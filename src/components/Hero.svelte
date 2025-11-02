<script lang="ts">
  import AndeanPattern from './AndeanPattern.svelte';
  import { goto } from '$app/navigation';
</script>

<section class="relative w-full h-[600px] bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0A] overflow-hidden">
  <div class="absolute inset-0 opacity-20">
    <AndeanPattern className="w-full h-full" />
  </div>

  <!-- Decorative shapes -->
  <div class="absolute top-20 left-10 w-16 h-16 border-2 border-[#F2D5A0] opacity-30 rotate-45"></div>
  <div class="absolute bottom-32 right-20 w-24 h-24 border-2 border-[#F2D5A0] opacity-20"></div>
  <div class="absolute top-1/3 right-1/4 w-12 h-12">
    <svg viewBox="0 0 50 50" class="opacity-25">
      <path d="M25 5 L30 20 L45 25 L30 30 L25 45 L20 30 L5 25 L20 20 Z" fill="#F2D5A0" />
    </svg>
  </div>

  <!-- Hero content -->
  <div class="relative z-10 max-w-[1920px] mx-auto px-8 h-full flex flex-col items-center justify-center text-center">
    <div class="max-w-3xl">
      <div class="flex items-center justify-center gap-4 mb-8">
        <div class="w-12 h-[2px] bg-[#F2D5A0]"></div>
        <svg width="20" height="20" viewBox="0 0 20 20">
          <path d="M10 2 L12 8 L18 10 L12 12 L10 18 L8 12 L2 10 L8 8 Z" fill="#F2D5A0" />
        </svg>
        <div class="w-12 h-[2px] bg-[#F2D5A0]"></div>
      </div>

      <h1 class="font-['Cormorant_Garamond'] text-6xl md:text-7xl text-[#F9F5EF] mb-6 tracking-wide">
        WasiQhatu
      </h1>

      <p class="font-['Lora'] text-xl md:text-2xl text-[#F2D5A0] mb-8 leading-relaxed">
        Craftsmanship that connects tradition and community
      </p>

      <p class="font-['Lora'] text-base md:text-lg text-[#F9F5EF] mb-10 max-w-2xl mx-auto opacity-90">
        Discover authentic Latin American artisan treasures. Each piece tells a story of heritage,
        skill, and cultural pride passed down through generations.
      </p>

      <!-- Updated button -->
      <button
        on:click={() => goto('/about')}
        class="bg-[#F2D5A0] text-[#3B1F0B] px-10 py-4 rounded-full hover:bg-[#E8C98A] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        About Us
      </button>

      <div class="flex items-center justify-center gap-4 mt-12">
        <div class="w-16 h-[1px] bg-[#F2D5A0] opacity-50"></div>
        <div class="w-2 h-2 bg-[#F2D5A0] rounded-full opacity-50"></div>
        <div class="w-16 h-[1px] bg-[#F2D5A0] opacity-50"></div>
      </div>
    </div>
  </div>
</section>
