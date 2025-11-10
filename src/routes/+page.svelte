<script>
  import { onMount } from 'svelte';
  import Hero from '../components/Hero.svelte';
  import ProductGrid from '../components/ProductGrid.svelte';

  export let data;

  let showWelcome = true;
  let welcomeFadingOut = false;

  $: ({ userRole } = data);

  // Auto-hide welcome message after 8 seconds
  onMount(() => {
    if (!userRole && showWelcome) {
      const timer = setTimeout(() => {
        welcomeFadingOut = true;
        setTimeout(() => showWelcome = false, 300);
      }, 8000);
      return () => clearTimeout(timer);
    }
  });

  function handleCloseWelcome() {
    welcomeFadingOut = true;
    setTimeout(() => showWelcome = false, 300);
  }
</script>

<!-- Hero section with Andean-inspired background -->
<Hero />

<!-- Product Grid Section -->
<ProductGrid />

<!-- Subtle help notice for first-time visitors -->
{#if !userRole && showWelcome}
  <div class:animate-fade-out={welcomeFadingOut} 
    class="fixed bottom-6 right-6 bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0E] text-[#F9F5EF] px-5 py-4 rounded-lg shadow-xl text-sm max-w-xs {
      welcomeFadingOut ? 'animate-fade-out' : 'animate-fade-in'
    }">
    <button
      on:click={handleCloseWelcome}
      class="absolute top-2 right-2 text-[#F2D5A0] hover:text-[#F9F5EF] transition-colors"
      aria-label="Close"
    >
      ✕
    </button>
    <p class="mb-1">👋 Welcome to WasiQhatu!</p>
    <p class="text-[#F2D5A0] text-xs leading-relaxed">
      Register as a Seller to access the management panel and sell your handcrafted products
    </p>
  </div>
{/if}

<style>
  .animate-fade-in {
    animation: fadeIn 0.3s ease-out;
  }

  .animate-fade-out {
    animation: fadeOut 0.3s ease-out forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(10px); }
  }
</style>
