<script lang="ts">
  import { goto } from '$app/navigation';

  const categories = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/5656671/pexels-photo-5656671.jpeg?_gl=1*14x2dgz*_ga*OTE4NzcwMDIzLjE3NjEwNTM3Mjc.*_ga_8JE65Q40S6*czE3NjE5NjQzNDQkbzIkZzEkdDE3NjE5NjQzNzYkajI4JGwwJGgw",
      name: "Textiles",
      description: "Handwoven fabrics made with ancestral techniques and natural dyes."
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/716107/pexels-photo-716107.jpeg?_gl=1*17co2j1*_ga*OTE4NzcwMDIzLjE3NjEwNTM3Mjc.*_ga_8JE65Q40S6*czE3NjE5NjQzNDQkbzIkZzEkdDE3NjE5NjQ1MDUkajI2JGwwJGgw",
      name: "Ceramics",
      description: "Earth and fire blended into timeless pieces of art."
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/34517677/pexels-photo-34517677.jpeg?_gl=1*11md9ph*_ga*OTE4NzcwMDIzLjE3NjEwNTM3Mjc.*_ga_8JE65Q40S6*czE3NjE5NjQzNDQkbzIkZzEkdDE3NjE5NjQ2MTMkajU5JGwwJGgw",
      name: "Jewelry",
      description: "Silver and gemstone designs inspired by Andean beauty."
    },
    {
      id: 4,
      image: "https://images.pexels.com/photos/65280/belts-belt-skin-colors-65280.jpeg?_gl=1*gb8rwt*_ga*OTE4NzcwMDIzLjE3NjEwNTM3Mjc.*_ga_8JE65Q40S6*czE3NjE5NjQzNDQkbzIkZzEkdDE3NjE5NjQ3ODkkajIwJGwwJGgw",
      name: "Leather Goods",
      description: "Handcrafted bags and accessories that last a lifetime."
    },
  ];

  // Smooth scroll or redirect depending on current route
  function goToProducts() {
    const productsSection = document.querySelector('#products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      goto('/products');
    }
  }
</script>

<section
  class="relative bg-[#F9F5EF] py-24 px-6 text-center text-[#3B1F0B] overflow-hidden"
>
  <!-- Fondo decorativo -->
  <div class="absolute inset-0 bg-[url('/patterns/andean-pattern.svg')] opacity-10 bg-repeat"></div>

  <div class="relative z-10 max-w-[1300px] mx-auto">
    <h2 class="text-4xl md:text-5xl font-['Cormorant_Garamond'] mb-3 text-[#8C3B0E] tracking-wide">
      Categories
    </h2>

    <!-- Separador decorativo -->
    <div class="flex justify-center mb-8">
      <svg width="140" height="10" viewBox="0 0 140 10" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0 5 L10 0 L20 5 L30 0 L40 5 L50 0 L60 5 L70 0 L80 5 L90 0 L100 5 L110 0 L120 5 L130 0 L140 5"
          stroke="#8C3B0E"
          stroke-width="2"
          fill="none"
        />
      </svg>
    </div>

    <!-- Texto introductorio -->
    <p class="max-w-2xl mx-auto text-[#3B1F0B]/80 font-['Lora'] text-base mb-14">
      Discover our curated selection of handcrafted pieces that celebrate Andean tradition and artistry.
    </p>

    <!-- Grid adaptable -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-4 md:px-0 animate-fadeIn"
    >
      {#each categories as category, i}
        <div
          on:click={goToProducts}
          class="group relative bg-[#FFF9F0] border border-[#F2D5A0]/40 rounded-2xl overflow-hidden shadow-md 
                 hover:shadow-2xl hover:border-[#8C3B0E]/60 transition-all duration-500 transform 
                 hover:-translate-y-2 cursor-pointer animate-slideUp opacity-0"
          style="animation-delay: {i * 0.15}s"
        >
          <!-- Imagen -->
          <div class="relative overflow-hidden">
            <img
              src={category.image}
              alt={category.name}
              class="w-full h-72 object-cover rounded-t-2xl group-hover:scale-110 transition-transform duration-700"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#8C3B0E]/35 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
            ></div>
          </div>

          <!-- Contenido -->
          <div class="p-7 text-left relative">
            <h3 class="text-2xl font-semibold text-[#8C3B0E] mb-2 font-['Cormorant_Garamond']">
              {category.name}
            </h3>
            <p class="text-[#3B1F0B]/80 text-sm font-['Lora'] leading-relaxed">
              {category.description}
            </p>

            <!-- Línea decorativa -->
            <div class="mt-4 w-20 h-[3px] bg-[#8C3B0E] rounded-full"></div>
          </div>
        </div>
      {/each}
    </div>

    <!-- Botón -->
    <button
      on:click={goToProducts}
      class="mt-16 bg-[#8C3B0E] text-[#F9F5EF] px-10 py-3.5 rounded-full font-['Lora'] 
             text-sm md:text-base font-medium shadow-md hover:bg-[#A4521E] 
             transition-transform duration-300 hover:scale-105"
    >
      View All Products
    </button>
  </div>
</section>

<style>
  /* Animaciones suaves en todas las pantallas */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .animate-fadeIn {
    animation: fadeIn 0.8s ease-out forwards;
  }

  .animate-slideUp {
    animation: slideUp 1s ease-out forwards;
  }

  @media (max-width: 768px) {
    .group {
      transform: none !important;
    }
  }
</style>