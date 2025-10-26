<script>
  import ProductCard from './ProductCard.svelte';
  
  const products = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1632649027900-389e810204e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHRleHRpbGUlMjBjcmFmdHxlbnwxfHx8fDE3NjEzMzg3MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Handwoven Textile',
      price: '$89.00',
      description: 'Traditional Andean woven textile with geometric patterns'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1760764541302-e3955fbc6b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcG90dGVyeSUyMGNlcmFtaWN8ZW58MXx8fHwxNzYxMzM4NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Artisan Ceramic Bowl',
      price: '$65.00',
      description: 'Hand-thrown ceramic with traditional glaze techniques'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1572796078439-ad087023b3b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMGJhc2tldCUyMGhhbmRjcmFmdHxlbnwxfHx8fDE3NjEzMTQ4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Woven Basket Set',
      price: '$52.00',
      description: 'Natural fiber baskets crafted using ancestral techniques'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1682316967717-16b32a406559?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwaGFuZG1hZGUlMjBiYWd8ZW58MXx8fHwxNzYxMzM4NzAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Leather Artisan Bag',
      price: '$125.00',
      description: 'Hand-stitched leather bag with traditional embossing'
    }
  ];
</script>

<section class="bg-[#F9F5EF] py-20 px-8">
  <div class="max-w-[1400px] mx-auto">
    <!-- Section Header -->
    <div class="text-center mb-16">
      <div class="flex items-center justify-center gap-3 mb-4">
        <div class="w-8 h-[2px] bg-[#8C3B0E]" />
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path d="M8 1 L10 6 L15 8 L10 10 L8 15 L6 10 L1 8 L6 6 Z" fill="#8C3B0E" />
        </svg>
        <div class="w-8 h-[2px] bg-[#8C3B0E]" />
      </div>
      
      <h2 class="font-['Cormorant_Garamond'] text-5xl text-[#3B1F0B] mb-4">
        Featured Products
      </h2>
      
      <p class="font-['Lora'] text-lg text-[#3B1F0B] opacity-70 max-w-2xl mx-auto">
        Discover handcrafted treasures made by skilled artisans across Latin America. 
        Each piece carries the soul of its maker and the spirit of ancestral traditions.
      </p>
    </div>

    <!-- Product Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {#each products as product (product.id)}
        <ProductCard
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      {/each}
    </div>

    <!-- View All Button -->
    <div class="text-center mt-12">
      <button class="bg-[#8C3B0E] text-[#F9F5EF] px-12 py-4 rounded-full hover:bg-[#7A3209] transition-all duration-300 shadow-md hover:shadow-lg">
        View All Products
      </button>
    </div>
  </div>
</section>