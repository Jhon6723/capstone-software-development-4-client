<script>
  export let image;
  export let name;
  export let price;
  export let description = '';
  export let onViewDetails; 
</script>

<div class="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
  <!-- Image with decorative border -->
  <div class="relative aspect-square overflow-hidden bg-[#F9F5EF]">
    <div class="absolute inset-0 border-8 border-[#F2D5A0] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none" />
    
    <img 
      src={image} 
      alt={name}
      class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
    
    <!-- Decorative corner elements -->
    <div class="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#8C3B0E] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
    <div class="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#8C3B0E] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
    <div class="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#8C3B0E] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
    <div class="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#8C3B0E] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
  </div>

  <!-- Content -->
  <div class="p-6 flex flex-col h-full">
    <h3 class="font-['Cormorant_Garamond'] text-2xl text-[#3B1F0B] mb-2 min-h-[60px]">
      {name}
    </h3>
    
    {#if description}
      <p class="font-['Lora'] text-sm text-[#3B1F0B] opacity-70 mb-3 ">
        {description}
      </p>
    {/if}
    
    <div class="flex items-center justify-between mb-4 ">
      <span class="font-['Cormorant_Garamond'] text-3xl text-[#8C3B0E]">
        {price}
      </span>
    </div>
        <button 
      on:click={onViewDetails}
      class="w-full bg-[#8C3B0E] text-[#F9F5EF] py-3 rounded-lg hover:bg-[#7A3209] transition-colors duration-200"
    >
      View Details
    </button>
  </div>
</div>
