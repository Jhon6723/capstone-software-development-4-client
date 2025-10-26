<script lang="ts">
  import logo from '$lib/assets/logo.png';
  let isMenuOpen = false;
</script>

<header class="fixed top-0 left-0 right-0 z-50 bg-[#8C3B0E] text-[#F9F5EF] shadow-md">
  <div class="max-w-[1920px] mx-auto px-8 py-4">
    <div class="flex items-center justify-between">
      <!-- Logo -->
      <div class="flex items-center gap-2">
        <img
          src={logo}
          alt="WasiQhatu logo"
          class="w-10 h-10 object-contain rounded-md"
        />
        <span class="font-['Cormorant_Garamond'] text-2xl tracking-wide">
          WasiQhatu
        </span>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8">
        <a href="#home" class="hover:text-[#F2D5A0] transition-colors duration-200">Home</a>
        <a href="#products" class="hover:text-[#F2D5A0] transition-colors duration-200">Products</a>
        <a href="#categories" class="hover:text-[#F2D5A0] transition-colors duration-200">Categories</a>
        <a href="#about" class="hover:text-[#F2D5A0] transition-colors duration-200">About Us</a>
        <a href="#contact" class="hover:text-[#F2D5A0] transition-colors duration-200">Contact</a>
      </nav>

      <!-- Icons -->
      <div class="flex items-center gap-4">
        <!-- User Button -->
        <button
          class="p-2 hover:bg-[#7A3209] rounded-lg transition-colors duration-200"
          aria-label="User profile"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M20 21V19C20 16.79 18.21 15 16 15H8C5.79 15 4 16.79 4 19V21"
              stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="7" r="4" stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round"
              stroke-linejoin="round"/>
          </svg>
        </button>

        <!-- Cart Button -->
        <button
          class="p-2 hover:bg-[#7A3209] rounded-lg transition-colors duration-200 relative"
          aria-label="Shopping cart"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M3 3h2l1.5 9h11L21 7H7" stroke="#F9F5EF" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="7" cy="19" r="1" fill="#F9F5EF"/>
            <circle cx="17" cy="19" r="1" fill="#F9F5EF"/>
          </svg>
          <span
            class="absolute top-0 right-0 bg-[#F2D5A0] text-[#3B1F0B] text-xs w-5 h-5 rounded-full flex items-center justify-center">
            0
          </span>
        </button>

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden p-2 hover:bg-[#7A3209] rounded-lg transition-colors duration-200"
          on:click={() => (isMenuOpen = !isMenuOpen)}
          aria-label="Menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16" stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4 12h16" stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4 18h16" stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile Menu -->
  {#if isMenuOpen}
    <div class="md:hidden bg-[#7A3209] text-[#F9F5EF] px-8 py-4 flex flex-col gap-4">
      <a href="#home" on:click={() => (isMenuOpen = false)}>Home</a>
      <a href="#products" on:click={() => (isMenuOpen = false)}>Products</a>
      <a href="#categories" on:click={() => (isMenuOpen = false)}>Categories</a>
      <a href="#about" on:click={() => (isMenuOpen = false)}>About Us</a>
      <a href="#contact" on:click={() => (isMenuOpen = false)}>Contact</a>
    </div>
  {/if}
</header>
