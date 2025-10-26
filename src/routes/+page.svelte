<script>
  import Header from '../components/Header.svelte';
  import Hero from '../components/Hero.svelte';
  import ProductGrid from '../components/ProductGrid.svelte'; 
</script>

<!-- Fixed and responsive header -->
<Header />

<main class="pt-20">
  <!-- Hero section with Andean-inspired background -->
  <Hero />

  <!-- About or introductory section -->
  <section
    id="about"
    class="text-center py-20 px-6 bg-[#F9F5EF] text-[#3B1F0B] flex flex-col items-center justify-center">
  </section>

  <!-- Product Grid Section -->
  <ProductGrid />

</main>

<!-- Footer -->
<footer class="bg-[#7A3E1C] text-center py-6 text-sm text-[#E8C49A]">
  © 2025 WasiQhatu. All rights reserved.
</footer>