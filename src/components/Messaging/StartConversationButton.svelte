<script>
  import { createEventDispatcher } from 'svelte';
  
  export let seller = null;
  export let product = null;
  export let user = null;
  export let userRole = null;
  
  const dispatch = createEventDispatcher();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  
  async function startConversation() {
    if (!user) {
      // Trigger auth modal
      window.dispatchEvent(new CustomEvent('showAuthModal'));
      return;
    }
    
    try {
      const token = localStorage.getItem('jwt_token');
      const response = await fetch(`${API_URL}/api/messages/conversations`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          sellerId: seller._id,
          productId: product?.id
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        // Open messages modal with the new conversation
        window.dispatchEvent(new CustomEvent('showMessages'));
      } else {
        // Si hay error, igual abrir mensajes (para demo)
        window.dispatchEvent(new CustomEvent('showMessages'));
      }
    } catch (error) {
      console.error('Error starting conversation:', error);
      // En caso de error, igual abrir el modal de mensajes
      window.dispatchEvent(new CustomEvent('showMessages'));
    }
  }
</script>

<button
  on:click={startConversation}
  class="w-full bg-[#F2D5A0] text-[#3B1F0B] py-3 px-6 rounded-lg font-semibold hover:bg-[#E6C990] transition-colors duration-200 flex items-center justify-center gap-2"
>
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
  </svg>
  Message Seller
</button>