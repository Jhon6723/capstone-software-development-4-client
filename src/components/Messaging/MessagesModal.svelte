<script>
  import { fade, scale } from 'svelte/transition';
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';
  import { webSocketService, isConnected, connectionError } from '$lib/websocket';
  import { conversations, unreadMessages } from '$lib/stores';
  
  export let isOpen = false;
  export let onClose = () => {};
  export let user = null;
  export let userRole = null;
  
  const dispatch = createEventDispatcher();
  
  let currentConversations = [];
  let selectedConversation = null;
  let messages = [];
  let newMessage = '';
  let isLoading = false;

  // Suscribirse a los stores
  const unsubscribeConvos = conversations.subscribe(convos => {
    currentConversations = convos;
  });

  // Datos de ejemplo (se mantienen como fallback)
  const exampleConversations = [
    {
      _id: 'conv1',
      buyer: { _id: 'buyer1', firstName: 'Ana', lastName: 'Garcia' },
      seller: { _id: 'seller123', firstName: 'María', lastName: 'Gonzales' },
      product: { _id: '1', name: 'Handwoven Textile' },
      lastMessage: { content: 'Hi, is this item still available?', createdAt: new Date() },
      unreadCount: 2,
      updatedAt: new Date()
    },
    {
      _id: 'conv2', 
      buyer: { _id: 'buyer2', firstName: 'Luis', lastName: 'Martinez' },
      seller: { _id: 'seller456', firstName: 'Carlos', lastName: 'Rodríguez' },
      product: { _id: '2', name: 'Artisan Ceramic Bowl' },
      lastMessage: { content: 'Thanks for the quick shipping!', createdAt: new Date() },
      unreadCount: 0,
      updatedAt: new Date()
    }
  ];

  const exampleMessages = [
    {
      _id: 'msg1',
      content: 'Hello, I\'m interested in this product',
      sender: { _id: 'buyer1', firstName: 'Ana', lastName: 'Garcia' },
      createdAt: new Date(Date.now() - 3600000)
    },
    {
      _id: 'msg2', 
      content: 'Hi Ana! Yes, it\'s available. Would you like more details?',
      sender: { _id: user?._id || 'seller123', firstName: 'You', lastName: '' },
      createdAt: new Date(Date.now() - 1800000)
    },
    {
      _id: 'msg3',
      content: 'Can you tell me about the materials used?',
      sender: { _id: 'buyer1', firstName: 'Ana', lastName: 'Garcia' },
      createdAt: new Date()
    }
  ];

  function loadConversations() {
    // Si no hay conversaciones en el store, usar las de ejemplo
    if (currentConversations.length === 0) {
      conversations.set(exampleConversations);
    }
  }

  function loadMessages(conversationId) {
    // Simular carga de mensajes (esto se reemplazará con llamadas reales a la API)
    selectedConversation = currentConversations.find(conv => conv._id === conversationId);
    
    // Unirse a la conversación via WebSocket si está conectado
    if (selectedConversation && $isConnected) {
      webSocketService.joinConversation(selectedConversation._id);
    }
    
    // Usar mensajes de ejemplo por ahora
    messages = exampleMessages;
  }

  async function sendMessage() {
    if (!newMessage.trim() || !selectedConversation || !user) return;
    
    const messageData = {
      conversationId: selectedConversation._id,
      content: newMessage.trim(),
      senderId: user._id,
      timestamp: new Date().toISOString()
    };

    try {
      // Intentar enviar via WebSocket si está conectado
      if ($isConnected) {
        webSocketService.sendMessage(messageData);
      }
      
      // Agregar mensaje localmente inmediatamente (optimistic update)
      const newMsg = {
        _id: 'msg' + Date.now(),
        content: newMessage.trim(),
        sender: { 
          _id: user._id, 
          firstName: 'You', 
          lastName: '' 
        },
        createdAt: new Date(),
        status: $isConnected ? 'sent' : 'sending'
      };
      
      messages = [...messages, newMsg];
      newMessage = '';
      
      // Scroll to bottom
      setTimeout(() => {
        const messagesContainer = document.querySelector('.messages-container');
        if (messagesContainer) {
          messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
      }, 100);
      
    } catch (error) {
      console.error('Error enviando mensaje:', error);
      // Mostrar error al usuario
      alert('Error al enviar mensaje. Intenta nuevamente.');
    }
  }

  function getOtherUser(conversation) {
    if (!conversation || !user) return { firstName: 'User', lastName: '' };
    
    if (userRole === 'seller') {
      return conversation.buyer;
    } else {
      return conversation.seller;
    }
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose();
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') onClose();
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      sendMessage();
    }
  }

  // Manejar mensajes entrantes via WebSocket
  function handleIncomingMessage(event) {
    const message = event.detail;
    
    // Si el mensaje es para la conversación actual, agregarlo
    if (selectedConversation && message.conversationId === selectedConversation._id) {
      const newMsg = {
        _id: message._id || 'msg-' + Date.now(),
        content: message.content,
        sender: message.senderId === user._id 
          ? { _id: user._id, firstName: 'You', lastName: '' }
          : getOtherUser(selectedConversation),
        createdAt: new Date(message.timestamp)
      };
      
      messages = [...messages, newMsg];
      
      // Scroll to bottom
      setTimeout(() => {
        const messagesContainer = document.querySelector('.messages-container');
        if (messagesContainer) {
          messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
      }, 100);
    }
  }

  onMount(() => {
    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('newMessage', handleIncomingMessage);
    
    return () => {
      document.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('newMessage', handleIncomingMessage);
    };
  });

  onDestroy(() => {
    unsubscribeConvos();
    
    // Salir de la conversación actual si existe
    if (selectedConversation && $isConnected) {
      webSocketService.leaveConversation(selectedConversation._id);
    }
  });

  $: if (isOpen && user) {
    loadConversations();
  }

  $: if (selectedConversation && isOpen) {
    loadMessages(selectedConversation._id);
  }

  $: if (!isOpen) {
    // Salir de la conversación cuando se cierra el modal
    if (selectedConversation && $isConnected) {
      webSocketService.leaveConversation(selectedConversation._id);
    }
  }
</script>

{#if isOpen}
  <div
    class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
    on:click={handleBackdropClick} 
    transition:fade={{ duration: 250 }}
    role="dialog" 
    aria-modal="true"
  >
    <div
      class="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col relative"
      transition:scale={{ duration: 250 }}
    >
      <!-- Close button -->
      <button
        on:click={onClose}
        class="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors z-10"
        aria-label="Close messages"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>

      <!-- WebSocket Status Indicator -->
      <div class="absolute top-4 left-4 z-10">
        {#if $isConnected}
          <div class="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
            <div class="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Conectado</span>
          </div>
        {:else}
          <div class="flex items-center gap-2 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
            <div class="w-2 h-2 bg-red-500 rounded-full"></div>
            <span>Desconectado</span>
          </div>
        {/if}
      </div>

      <div class="flex flex-1 overflow-hidden">
        <!-- Conversations sidebar -->
        <div class="w-1/3 border-r border-gray-200 flex flex-col">
          <div class="p-4 border-b border-gray-200">
            <h2 class="text-lg font-semibold text-gray-800">Messages</h2>
          </div>
          
          <div class="flex-1 overflow-y-auto">
            {#if currentConversations.length === 0}
              <div class="p-4 text-center text-gray-500">
                <p>No conversations yet</p>
                <p class="text-sm mt-2">Start a conversation from a product page!</p>
              </div>
            {:else}
              {#each currentConversations as conversation}
                <button
                  class="w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left {selectedConversation?._id === conversation._id ? 'bg-[#8C3B0E]/10' : ''}"
                  on:click={() => selectedConversation = conversation}
                >
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-[#8C3B0E] rounded-full flex items-center justify-center text-white font-medium">
                      {getOtherUser(conversation).firstName?.charAt(0) || 'U'}
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex justify-between items-start">
                        <h3 class="font-medium text-gray-800 truncate">
                          {getOtherUser(conversation).firstName} {getOtherUser(conversation).lastName}
                        </h3>
                        {#if conversation.unreadCount > 0}
                          <span class="bg-[#8C3B0E] text-white text-xs px-2 py-1 rounded-full">
                            {conversation.unreadCount}
                          </span>
                        {/if}
                      </div>
                      <p class="text-sm text-gray-500 truncate">
                        {conversation.lastMessage?.content || 'No messages yet'}
                      </p>
                      {#if conversation.product}
                        <p class="text-xs text-gray-400 mt-1">
                          About: {conversation.product.name}
                        </p>
                      {/if}
                    </div>
                  </div>
                </button>
              {/each}
            {/if}
          </div>
        </div>

        <!-- Messages area -->
        <div class="flex-1 flex flex-col">
          {#if selectedConversation}
            <!-- Chat header -->
            <div class="p-4 border-b border-gray-200">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-[#8C3B0E] rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {getOtherUser(selectedConversation).firstName?.charAt(0) || 'U'}
                </div>
                <div>
                  <h3 class="font-medium text-gray-800">
                    {getOtherUser(selectedConversation).firstName} {getOtherUser(selectedConversation).lastName}
                  </h3>
                  <p class="text-sm text-gray-500">
                    {userRole === 'seller' ? 'Customer' : 'Seller'}
                    {#if !$isConnected}
                      <span class="text-red-500 ml-2">(Offline)</span>
                    {/if}
                  </p>
                </div>
              </div>
            </div>

            <!-- Messages container -->
            <div class="flex-1 overflow-y-auto p-4 messages-container">
              {#if messages.length === 0}
                <div class="text-center text-gray-500 mt-8">
                  <p>No messages yet. Start the conversation!</p>
                </div>
              {:else}
                {#each messages as message}
                  <div class="flex {message.sender._id === user._id ? 'justify-end' : 'justify-start'} mb-4">
                    <div class="max-w-xs lg:max-w-md {message.sender._id === user._id ? 'bg-[#8C3B0E] text-white' : 'bg-gray-200 text-gray-800'} rounded-lg px-4 py-2">
                      <p class="text-sm">{message.content}</p>
                      <p class="text-xs opacity-70 mt-1">
                        {new Date(message.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        {#if message.status === 'sending'}
                          <span class="italic"> (enviando...)</span>
                        {/if}
                      </p>
                    </div>
                  </div>
                {/each}
              {/if}
            </div>

            <!-- Message input -->
            <div class="p-4 border-t border-gray-200">
              <form on:submit|preventDefault={sendMessage} class="flex gap-2">
                <input
                  type="text"
                  bind:value={newMessage}
                  placeholder="Type your message..."
                  class="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent"
                  disabled={!$isConnected}
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim() || !$isConnected}
                  class="bg-[#8C3B0E] text-white px-4 py-2 rounded-lg hover:bg-[#7A3209] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {#if $isConnected}
                    Send
                  {:else}
                    Offline
                  {/if}
                </button>
              </form>
              {#if !$isConnected}
                <p class="text-xs text-red-500 mt-2">
                  No estás conectado. Los mensajes se enviarán cuando se restablezca la conexión.
                </p>
              {/if}
            </div>
          {:else}
            <!-- Empty state -->
            <div class="flex-1 flex items-center justify-center text-gray-500">
              <div class="text-center">
                <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                </svg>
                <p class="text-lg font-medium mb-2">No conversation selected</p>
                <p class="text-sm">Choose a conversation from the list to start messaging</p>
              </div>
            </div>
          {/if}
        </div>
      </div>
    </div>
  </div>
{/if}