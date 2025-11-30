<script>
  import { onMount } from 'svelte';
  import { Heart, Users, Globe, Award } from 'lucide-svelte';
  import AndeanPattern from './AndeanPattern.svelte';

  onMount(() => {
    window.scrollTo(0, 0);
  });
</script>

<div class="min-h-screen bg-[#F9F5EF] relative overflow-hidden">
  <!-- Decorative pattern background -->
  <div class="absolute top-0 right-0 opacity-[0.03] pointer-events-none">
    <AndeanPattern />
  </div>

  <!-- Hero Section -->
  <section class="relative pt-24 pb-16 px-6 md:px-8">
    <div class="max-w-4xl mx-auto text-center">
      <!-- Decorative element -->
      <div class="flex items-center justify-center gap-3 mb-6">
        <div class="w-16 h-[2px] bg-[#D4A574]" />
        <div class="w-3 h-3 bg-[#8C3B0E] rounded-full" />
        <div class="w-16 h-[2px] bg-[#D4A574]" />
      </div>

      <h1 class="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#3B1F0B] mb-6">
        About WasiQhatu
      </h1>
      <p class="font-['Lora'] text-xl text-[#3B1F0B]/80 leading-relaxed max-w-3xl mx-auto">
        A marketplace where Andean artisan tradition meets the modern world
      </p>
    </div>
  </section>

  <!-- Story Section -->
  <section class="py-16 px-6 md:px-8">
    <div class="max-w-6xl mx-auto">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="font-['Cormorant_Garamond'] text-4xl text-[#3B1F0B] mb-6">
            Our Story
          </h2>
          <div class="space-y-4 font-['Lora'] text-[#3B1F0B]/80 leading-relaxed">
            <p>
              WasiQhatu was born from the dream of connecting Andean artisans with people who value 
              traditional art and authentic craftsmanship. In Quechua, "Wasi" means home 
              and "Qhatu" means market, thus creating a "home market" where every product 
              tells a story.
            </p>
            <p>
              Founded in 2024, we started as a small initiative to help local artisans 
              share their work with the world. Today, we are a vibrant community of 
              creators and art lovers who celebrate the rich cultural heritage of the Andes.
            </p>
            <p>
              Every piece on our platform is unique, handmade with techniques passed down 
              from generation to generation, using natural and sustainable materials.
            </p>
          </div>
        </div>
        <div class="relative">
          <div class="bg-gradient-to-br from-[#F2D5A0] to-[#D4A574] rounded-2xl p-8 shadow-lg">
            <div class="aspect-square bg-[#8C3B0E]/10 rounded-xl flex items-center justify-center">
              <div class="text-center">
                <div class="w-20 h-20 bg-[#8C3B0E] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart size={40} class="text-[#F9F5EF]" />
                </div>
                <p class="font-['Cormorant_Garamond'] text-2xl text-[#3B1F0B]">
                  Made with love<br />and tradition
                </p>
              </div>
            </div>
          </div>
          <!-- Decorative corner element -->
          <div class="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-[#8C3B0E] rounded-full opacity-20"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Values Section -->
  <section class="py-16 px-6 md:px-8 bg-gradient-to-b from-transparent to-[#F2D5A0]/20">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-12">
        <h2 class="font-['Cormorant_Garamond'] text-4xl text-[#3B1F0B] mb-4">
          Our Values
        </h2>
        <p class="font-['Lora'] text-[#3B1F0B]/70">
          What drives us every day
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <!-- Value 1 -->
        <div class="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow border-t-4 border-[#8C3B0E]">
          <div class="w-16 h-16 bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0E] rounded-full flex items-center justify-center mb-6">
            <Users size={32} class="text-[#F9F5EF]" />
          </div>
          <h3 class="font-['Cormorant_Garamond'] text-2xl text-[#3B1F0B] mb-4">
            Community
          </h3>
          <p class="font-['Lora'] text-[#3B1F0B]/80 leading-relaxed">
            We build meaningful connections between artisans and buyers, 
            strengthening the artisan community.
          </p>
        </div>

        <!-- Value 2 -->
        <div class="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow border-t-4 border-[#8C3B0E]">
          <div class="w-16 h-16 bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0E] rounded-full flex items-center justify-center mb-6">
            <Globe size={32} class="text-[#F9F5EF]" />
          </div>
          <h3 class="font-['Cormorant_Garamond'] text-2xl text-[#3B1F0B] mb-4">
            Sustainability
          </h3>
          <p class="font-['Lora'] text-[#3B1F0B]/80 leading-relaxed">
            We promote sustainable and environmentally friendly practices 
            at every stage of the process.
          </p>
        </div>

        <!-- Value 3 -->
        <div class="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow border-t-4 border-[#8C3B0E]">
          <div class="w-16 h-16 bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0E] rounded-full flex items-center justify-center mb-6">
            <Award size={32} class="text-[#F9F5EF]" />
          </div>
          <h3 class="font-['Cormorant_Garamond'] text-2xl text-[#3B1F0B] mb-4">
            Authenticity
          </h3>
          <p class="font-['Lora'] text-[#3B1F0B]/80 leading-relaxed">
            Every product is genuinely artisanal, preserving traditional 
            techniques and cultural identity.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Mission Section -->
  <section class="py-16 px-6 md:px-8">
    <div class="max-w-4xl mx-auto bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0E] rounded-2xl p-12 text-center shadow-2xl">
      <h2 class="font-['Cormorant_Garamond'] text-4xl text-[#F9F5EF] mb-6">
        Our Mission
      </h2>
      <p class="font-['Lora'] text-xl text-[#F2D5A0] leading-relaxed">
        Empower Andean artisans by providing them with a platform to 
        share their art with the world, while preserving and celebrating the rich 
        cultural traditions that have been passed down through generations.
      </p>
      
      <!-- Decorative elements -->
      <div class="flex items-center justify-center gap-3 mt-8">
        <div class="w-2 h-2 bg-[#F2D5A0] rounded-full" />
        <div class="w-3 h-3 bg-[#F2D5A0] rounded-full" />
        <div class="w-2 h-2 bg-[#F2D5A0] rounded-full" />
      </div>
    </div>
  </section>

  <!-- Stats Section -->
  <section class="py-16 px-6 md:px-8 bg-white/50">
    <div class="max-w-6xl mx-auto">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div class="text-center">
          <div class="font-['Cormorant_Garamond'] text-5xl text-[#8C3B0E] mb-2">150+</div>
          <p class="font-['Lora'] text-[#3B1F0B]/70">Artisans</p>
        </div>
        <div class="text-center">
          <div class="font-['Cormorant_Garamond'] text-5xl text-[#8C3B0E] mb-2">500+</div>
          <p class="font-['Lora'] text-[#3B1F0B]/70">Products</p>
        </div>
        <div class="text-center">
          <div class="font-['Cormorant_Garamond'] text-5xl text-[#8C3B0E] mb-2">25+</div>
          <p class="font-['Lora'] text-[#3B1F0B]/70">Communities</p>
        </div>
        <div class="text-center">
          <div class="font-['Cormorant_Garamond'] text-5xl text-[#8C3B0E] mb-2">100%</div>
          <p class="font-['Lora'] text-[#3B1F0B]/70">Handmade</p>
        </div>
      </div>
    </div>
  </section>
</div>
