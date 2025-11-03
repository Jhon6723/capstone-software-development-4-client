<script>
  export let filters = {};
  export let onFiltersChange = () => {};
  export let isOpen = false;
  export let onClose = () => {};
  export let onApplyFilters = () => {};

  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'textiles', label: 'Textiles' },
    { value: 'ceramics', label: 'Ceramics' },
    { value: 'natural-fibers', label: 'Natural Fibers' },
    { value: 'leather', label: 'Leather' }
  ];

  const priceRanges = [
    { min: 0, max: 50, label: 'Under $50' },
    { min: 50, max: 100, label: '$50 - $100' },
    { min: 100, max: null, label: 'Over $100' }
  ];

  function handleCategoryChange(event) {
    const category = event.target.value;
    onFiltersChange({
      ...filters,
      category: category || null
    });
  }

  function handlePriceRangeChange(range) {
    onFiltersChange({
      ...filters,
      minPrice: range.min,
      maxPrice: range.max
    });
  }

  function clearFilters() {
    onFiltersChange({
      category: null,
      minPrice: null,
      maxPrice: null
    });
  }

  function handleApply() {
    onApplyFilters(filters);
    onClose();
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }
</script>

{#if isOpen}
  <div 
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all duration-300"
    on:click={handleBackdropClick}
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 max-h-[80vh] overflow-hidden">
      <div class="p-6">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900">Filters</h3>
          <button 
            on:click={onClose}
            class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="#4B5563" stroke-width="2"/>
            </svg>
          </button>
        </div>

        <!-- Filtros -->
        <div class="max-h-[60vh] overflow-y-auto">
          <!-- Category Filter -->
          <div class="mb-6">
            <h4 class="font-medium text-gray-700 mb-3">Category</h4>
            <select 
              value={filters.category || ''}
              on:change={handleCategoryChange}
              class="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent"
            >
              {#each categories as category}
                <option value={category.value}>{category.label}</option>
              {/each}
            </select>
          </div>

          <!-- Price Range Filter -->
          <div class="mb-6">
            <h4 class="font-medium text-gray-700 mb-3">Price Range</h4>
            <div class="space-y-2">
              {#each priceRanges as range}
                <label class="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="priceRange"
                    checked={filters.minPrice === range.min && filters.maxPrice === range.max}
                    on:change={() => handlePriceRangeChange(range)}
                    class="text-[#8C3B0E] focus:ring-[#8C3B0E]"
                  />
                  <span class="text-gray-700">{range.label}</span>
                </label>
              {/each}
              
              <!-- Custom Price Range -->
              <div class="pt-2 border-t border-gray-200">
                <label class="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="priceRange"
                    checked={filters.minPrice !== undefined && filters.maxPrice !== undefined && 
                             !priceRanges.some(r => r.min === filters.minPrice && r.max === filters.maxPrice)}
                    on:change={() => handlePriceRangeChange({ min: null, max: null })}
                    class="text-[#8C3B0E] focus:ring-[#8C3B0E]"
                  />
                  <span class="text-gray-700">Custom Range</span>
                </label>
                
                <div class="flex space-x-2 mt-2">
                  <input 
                    type="number" 
                    placeholder="Min"
                    value={filters.minPrice || ''}
                    on:input={(e) => onFiltersChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : null })}
                    class="flex-1 p-2 border border-gray-300 rounded text-sm"
                  />
                  <input 
                    type="number" 
                    placeholder="Max" 
                    value={filters.maxPrice || ''}
                    on:input={(e) => onFiltersChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : null })}
                    class="flex-1 p-2 border border-gray-300 rounded text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Active Filters Display -->
          {#if filters.category || filters.minPrice !== undefined || filters.maxPrice !== undefined}
            <div class="pt-4 border-t border-gray-200">
              <h4 class="font-medium text-gray-700 mb-2">Active Filters</h4>
              <div class="flex flex-wrap gap-2">
                {#if filters.category}
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#F2D5A0] text-[#8C3B0E]">
                    Category: {categories.find(c => c.value === filters.category)?.label}
                    <button 
                      on:click={() => onFiltersChange({ ...filters, category: null })}
                      class="ml-1 hover:text-[#7A3209]"
                    >×</button>
                  </span>
                {/if}
                {#if filters.minPrice !== undefined}
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#F2D5A0] text-[#8C3B0E]">
                    Min: ${filters.minPrice}
                    <button 
                      on:click={() => onFiltersChange({ ...filters, minPrice: null })}
                      class="ml-1 hover:text-[#7A3209]"
                    >×</button>
                  </span>
                {/if}
                {#if filters.maxPrice !== undefined}
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#F2D5A0] text-[#8C3B0E]">
                    Max: ${filters.maxPrice}
                    <button 
                      on:click={() => onFiltersChange({ ...filters, maxPrice: null })}
                      class="ml-1 hover:text-[#7A3209]"
                    >×</button>
                  </span>
                {/if}
              </div>
            </div>
          {/if}
        </div>

        <!-- Botones de acción -->
        <div class="flex gap-3 pt-4 border-t border-gray-200">
          <button 
            on:click={clearFilters}
            class="flex-1 py-3 px-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Clear All
          </button>
          <button 
            on:click={handleApply}
            class="flex-1 bg-[#8C3B0E] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#7A3209] transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  </div>
{/if}