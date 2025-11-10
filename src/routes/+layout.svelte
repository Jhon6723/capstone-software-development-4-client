<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import Header from '../components/Header.svelte';
  import Footer from '../components/Footer.svelte';
  import AuthModal from '../components/AuthModal.svelte';

  export let data;

  let userRole = data.userRole;
  let isSellerPending = data.isSellerPending;
  let showAuthModal = false;

  // Mantener sincronizado si data cambia
  $: ({ userRole, isSellerPending } = data);

  $: if (userRole === 'seller' && $page.url.pathname === '/') {
    goto('/seller-dashboard');
  }

  function handleLoginComplete(event: CustomEvent<'buyer' | 'seller'>) {
    const role = event.detail;
    userRole = role;
    if (role === 'seller') isSellerPending = false;
    showAuthModal = false;
  }

  function handleRegisterComplete(event: CustomEvent<'buyer' | 'seller'>) {
    const role = event.detail;
    userRole = role;
    if (role === 'seller') isSellerPending = true;
    showAuthModal = false;
  }

  function handleLogout() {
    userRole = null;
    isSellerPending = false;
  }
</script>

<!-- Header -->
<Header 
  {userRole}
  onOpenAuth={() => (showAuthModal = true)} 
  onLogout={handleLogout}
/>

<!-- Main content -->
<main class="min-h-screen bg-[#F9F5EF] pt-[72px]">
  <slot />
</main>

<!-- Footer -->
<Footer />

<!-- Auth Modal -->
<AuthModal 
  isOpen={showAuthModal} 
  onClose={() => (showAuthModal = false)}
  on:loginComplete={handleLoginComplete}
  on:registerComplete={handleRegisterComplete}
/>
