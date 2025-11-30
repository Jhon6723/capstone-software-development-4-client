<script>
  import { onMount, onDestroy } from 'svelte';
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { user } from '$lib/stores';
  import { webSocketService } from '$lib/websocket';
  import { browser } from '$app/environment';
  import Header from '../components/Header.svelte';
  import Footer from '../components/Footer.svelte';
  import AuthModal from '../components/AuthModal.svelte';
  import ShoppingCart from '../components/ShoppingCart.svelte';
  import MessagesModal from '../components/Messaging/MessagesModal.svelte';

  export let data;

  let userRole = null;
  let showAuthModal = false;
  let showCart = false;
  let showMessagesModal = false;

  // Inicializar store de usuario
  $: {
    if (data?.user) {
      user.set(data.user);
      userRole = data.user.role;
    }
  }

  // Función para cargar datos del usuario y conectar WebSocket
  function loadUserData() {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      const jwtToken = localStorage.getItem('jwt_token'); // 👈 CORREGIDO: era 'token'
      
      console.log('🔍 DEBUG - Tokens en localStorage:', {
        userData: userData,
        jwtToken: jwtToken, // 👈 CORREGIDO: era 'jwtToken'
        jwtTokenLength: jwtToken?.length,
        jwtTokenFirst50: jwtToken?.substring(0, 50),
        allStorageKeys: Object.keys(localStorage).filter(key => 
          key.includes('token') || key.includes('auth') || key.includes('user') || key.includes('firebase')
        )
      });

      // Verificar estructura del token
      if (jwtToken) {
        try {
          const tokenParts = jwtToken.split('.');
          console.log('🔐 Análisis del token:', {
            partsCount: tokenParts.length,
            looksLikeJWT: tokenParts.length === 3,
            header: tokenParts[0] ? JSON.parse(atob(tokenParts[0])) : 'invalid',
            payload: tokenParts[1] ? JSON.parse(atob(tokenParts[1])) : 'invalid'
          });
        } catch (e) {
          console.log('❌ Token no es un JWT válido:', e.message);
        }
      }

      if (userData && jwtToken) {
        try {
          const parsedUser = JSON.parse(userData);
          console.log('👤 Usuario del localStorage:', parsedUser);
          
          user.set(parsedUser);
          userRole = parsedUser?.role;
          
          console.log('🔌 Conectando WebSocket con token...');
          webSocketService.connect(jwtToken);
          
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      } else {
        console.log('⚠️ No hay userData o jwtToken en localStorage');
        user.set(null);
        userRole = null;
        webSocketService.disconnect();
      }
    }
  } // 👈 CORREGIDO: esta llave estaba mal ubicada

  // Cargar datos iniciales
  onMount(() => {
    if (!browser) return;

    loadUserData();

    // Escuchar cambios en localStorage
    window.addEventListener('storage', loadUserData);
    
    // Escuchar eventos globales
    window.addEventListener('showAuthModal', () => {
      showAuthModal = true;
    });
    
    window.addEventListener('showCart', () => {
      showCart = true;
    });

    window.addEventListener('showMessages', () => {
      showMessagesModal = true;
    });

    // Escuchar eventos de WebSocket
    window.addEventListener('newMessage', handleNewMessage);
    window.addEventListener('newNotification', handleNewNotification);
  });

  onDestroy(() => {
    if (!browser) return;
    // Limpiar event listeners
    window.removeEventListener('storage', loadUserData);
    window.removeEventListener('showAuthModal', () => {});
    window.removeEventListener('showCart', () => {});
    window.removeEventListener('showMessages', () => {});
    window.removeEventListener('newMessage', handleNewMessage);
    window.removeEventListener('newNotification', handleNewNotification);
    
    // Desconectar WebSocket
    webSocketService.disconnect();
  });

  function handleNewMessage(event) {
    console.log('📩 Nuevo mensaje recibido en layout:', event.detail);
    // Aquí puedes mostrar una notificación toast, etc.
  }

  function handleNewNotification(event) {
    console.log('🔔 Nueva notificación en layout:', event.detail);
    // Mostrar notificación al usuario
  }

  // Función para manejar cuando un usuario hace login
  function handleUserLoggedIn(event) {
    console.log('🎯 Layout - User logged in event received:', event.detail);
    const userData = event.detail.user;
    user.set(userData);
    userRole = userData.role;
    
    // Conectar WebSocket después del login
    const token = localStorage.getItem('jwt_token');
    if (token) {
      setTimeout(() => {
        webSocketService.connect(token);
      }, 1000);
    }
    
    // Disparar evento para que el Header se actualice
    window.dispatchEvent(new CustomEvent('userAuthChange'));
    
    // Cerrar modal
    showAuthModal = false;
    
    // Redirigir si es seller
    if (userRole === 'seller' && $page.url.pathname === '/') {
      goto('/seller-dashboard');
    }
  }

  // Redirección automática para sellers
  $: if (userRole === 'seller' && $page.url.pathname === '/') {
    console.log('🔄 Layout - Redirecting seller to dashboard');
    goto('/seller-dashboard');
  }

  function handleOpenAuth() {
    showAuthModal = true;
  }

  function handleCloseAuth() {
    showAuthModal = false;
  }

  function handleCloseCart() {
    showCart = false;
  }

  function handleCloseMessages() {
    showMessagesModal = false;
  }

  function handleLogout() {
    user.set(null);
    userRole = null;
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    
    // Desconectar WebSocket al hacer logout
    webSocketService.disconnect();
    
    // Disparar evento para que el Header se actualice
    window.dispatchEvent(new CustomEvent('userAuthChange'));
    
    goto('/');
  }
</script>

<Header 
  {userRole}
  onOpenAuth={handleOpenAuth} 
  onLogout={handleLogout}
/>

<main class="min-h-screen bg-[#F9F5EF] pt-[72px]">
  <slot {data} />
</main>

<Footer {userRole} />

{#if showAuthModal}
  <AuthModal 
    isOpen={showAuthModal} 
    onClose={handleCloseAuth}
    on:userLoggedIn={handleUserLoggedIn}
  />
{/if}

{#if showCart}
  <ShoppingCart 
    isOpen={showCart} 
    onClose={handleCloseCart}
  />
{/if}

{#if showMessagesModal}
  <MessagesModal 
    isOpen={showMessagesModal} 
    onClose={handleCloseMessages}
    {userRole}
  />
{/if}