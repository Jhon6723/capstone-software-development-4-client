<script>
  import ProductGrid from '../../components/ProductGridAll.svelte';
  import ProductFilters from '../../components/ProductFilters.svelte';
  
  let activeFilters = {};
  let showFiltersModal = false;
  
  function handleFiltersChange(newFilters) {
    activeFilters = newFilters;
  }
</script>

<main class="pt-0">
  <!-- Botón para abrir filtros -->
  <div class="bg-[#F9F5EF] py-4 px-8">
    <div class="max-w-[1400px] mx-auto">
      <button 
        on:click={() => showFiltersModal = true}
        class="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-shadow"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" stroke="#8C3B0E" stroke-width="2"/>
        </svg>
        <span class="text-[#8C3B0E] font-medium">Filters</span>
      </button>
    </div>
  </div>

  <ProductGrid filters={activeFilters} />

  <ProductFilters 
    isOpen={showFiltersModal}
    onClose={() => showFiltersModal = false}
    filters={activeFilters}
    onFiltersChange={handleFiltersChange}
  />
</main>