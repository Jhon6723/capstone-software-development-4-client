<script lang="ts">
  import Header from '../components/Header.svelte';
  import Footer from '../components/Footer.svelte';
  import AuthModal from '../components/AuthModal.svelte';

  let showAuthModal = false;
</script>

<!-- Header -->
<Header onOpenAuth={() => (showAuthModal = true)} />

<!-- Main content -->
<main class="pt-18 bg-[#F9F5EF]">
  <slot />
</main>

<!-- Footer -->
<Footer />

<!-- Auth Modal -->
<AuthModal isOpen={showAuthModal} onClose={() => (showAuthModal = false)} />
