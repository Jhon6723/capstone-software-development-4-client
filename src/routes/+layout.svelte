<script>
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import Header from '../components/Header.svelte';
  import Footer from '../components/Footer.svelte';
  import AuthModal from '../components/AuthModal.svelte';
  import ShoppingCart from '../components/ShoppingCart.svelte';
  import MessagesModal from '../components/Messaging/MessagesModal.svelte';
  import { onDestroy } from 'svelte';

  export let data;

  let user = null;
  let userRole = null;
  let showAuthModal = false;
  let showCart = false;
  let showMessagesModal = false;

  // Función para cargar datos del usuario
  function loadUserData() {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) {
        try {
          user = JSON.parse(userData);
          userRole = user?.role;
          console.log('🔄 Layout - User data loaded:', { user, userRole });
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      } else {
        user = null;
        userRole = null;
      }
    }
  }

  // Cargar datos iniciales
  loadUserData();

  // Escuchar cambios en localStorage
  if (typeof window !== 'undefined') {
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
  }

  // Función para manejar cuando un usuario hace login
  function handleUserLoggedIn(event) {
    console.log('🎯 Layout - User logged in event received:', event.detail);
    user = event.detail.user;
    userRole = event.detail.user.role;
    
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
    user = null;
    userRole = null;
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart'); // Limpiar carrito al hacer logout
    
    // Disparar evento para que el Header se actualice
    window.dispatchEvent(new CustomEvent('userAuthChange'));
    
    goto('/');
  }

  // Cleanup
  if (typeof window !== 'undefined') {
    onDestroy(() => {
      window.removeEventListener('storage', loadUserData);
      window.removeEventListener('showAuthModal', () => {});
      window.removeEventListener('showCart', () => {});
      window.removeEventListener('showMessages', () => {});
    });
  }
</script>

<Header 
  {user}
  {userRole}
  onOpenAuth={handleOpenAuth} 
  onLogout={handleLogout}
/>

<main class="min-h-screen bg-[#F9F5EF] pt-[72px]">
  <slot {data} />
</main>

<Footer {user} {userRole} />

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
    {user}
    {userRole}
  />
{/if}