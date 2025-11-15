<script>
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import Header from '../components/Header.svelte';
  import Footer from '../components/Footer.svelte';
  import AuthModal from '../components/AuthModal.svelte';
  import { onDestroy } from 'svelte';

  export let data;

  let user = null;
  let userRole = null;
  let showAuthModal = false;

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

  function handleLogout() {
    user = null;
    userRole = null;
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
    
    // Disparar evento para que el Header se actualice
    window.dispatchEvent(new CustomEvent('userAuthChange'));
    
    goto('/');
  }

  // Cleanup
  if (typeof window !== 'undefined') {
    onDestroy(() => {
      window.removeEventListener('storage', loadUserData);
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