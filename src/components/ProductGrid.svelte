<script>
  import ProductCard from './ProductCard.svelte';
  import ProductReviews from './ProductReviews.svelte';
  import StartConversationButton from './Messaging/StartConversationButton.svelte';
  import { onMount } from 'svelte';
  import no_image from '$lib/assets/no_image.png';
  
  export let filters = {}; // Recibe filtros como prop
  
  let selectedProduct = null;
  let isModalOpen = false;
  let products = [];
  let isLoading = true;
  let error = null;
  let pagination = {};
  let user = null;
  let userRole = null;
  
  // Cargar datos del usuario
  function loadUserData() {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) {
        try {
          const parsedUser = JSON.parse(userData);
          user = parsedUser;
          userRole = parsedUser?.role;
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    }
  }

  // Función para cargar productos desde la API
  async function fetchProducts(filters = {}) {
    try {
      isLoading = true;
      error = null;
      
      // Construir query parameters basados en los filtros
      const params = new URLSearchParams({
        page: '1',
        limit: '24',
        skip: '0',
        sortBy: 'price',
        order: 'asc',
        ...(filters.minPrice && { minPrice: filters.minPrice.toString() }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice.toString() }),
        ...(filters.category && { category: filters.category })
      });

      const response = await fetch(`http://localhost:3000/api/products?${params}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      products = data.data.map(product => ({
        id: product._id,
        image: product.images && product.images.length > 0 ? product.images[0] : no_image,
        name: product.name,
        price: `$${product.price.toFixed(2)}`,
        priceValue: product.price,
        category: product.category,
        description: product.description,
        details: product.description,
        stock: product.stock,
        isActive: product.isActive,
        sellerId: product.createdBy // Usar createdBy como sellerId
      }));
      
      pagination = data.pagination;
      
    } catch (err) {
      console.error('Error fetching products:', err);
      error = err.message;
      products = [];
    } finally {
      isLoading = false;
    }
  }

  // Datos de ejemplo para vendedores
  const sellers = {
    '690b79e0643e644fd0be2ddb': {
      _id: '690b79e0643e644fd0be2ddb',
      firstName: 'Artisan',
      lastName: 'Seller',
      email: 'artisan@example.com',
      role: 'seller'
    }
    // Puedes expandir esto con más vendedores según necesites
  };

  // Filtrar productos basado en los filtros aplicados
  $: filteredProducts = products.filter(product => {
    
    // Filtro por categoría (si no se está filtrando por backend)
    if (filters.category && product.category !== filters.category) {
      return false;
    }
    
    // Filtro por precio mínimo (si no se está filtrando por backend)
    if (filters.minPrice && product.priceValue < filters.minPrice) {
      return false;
    }
    
    // Filtro por precio máximo (si no se está filtrando por backend)
    if (filters.maxPrice && product.priceValue > filters.maxPrice) {
      return false;
    }
    
    return true;
  });

  // Obtener información del vendedor para el producto seleccionado
  $: selectedSeller = selectedProduct ? sellers[selectedProduct.sellerId] : null;

  function openModal(product) {
    selectedProduct = product;
    isModalOpen = true;
    loadUserData(); // Cargar datos del usuario al abrir el modal
  }

  function closeModal() {
    isModalOpen = false;
    selectedProduct = null;
    selectedSeller = null;
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }

  function handleAddToCart(product) {
    // Disparar evento global para que el Header/carrito lo capture
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('addToCart', {
        detail: product
      }));
    }
  }

  function handleBuyNow(product) {
    if (typeof window !== 'undefined') {
      const user = JSON.parse(localStorage.getItem('user') || 'null');
      if (!user) {
        window.dispatchEvent(new CustomEvent('showAuthModal'));
        return;
      }
      
      // Lógica directa de compra
      console.log('Buy now:', product);
      alert(`Proceeding to checkout for: ${product.name}`);
    }
  }

  // Cargar productos cuando el componente se monta
  onMount(() => {
    fetchProducts();
    loadUserData();
    
    // Escuchar cambios en el usuario
    if (typeof window !== 'undefined') {
      window.addEventListener('userAuthChange', loadUserData);
      window.addEventListener('storage', loadUserData);
    }
    
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('userAuthChange', loadUserData);
        window.removeEventListener('storage', loadUserData);
      }
    };
  });

  // Reactividad: cuando cambian los filtros, recargar productos
  $: {
    if (filters) {
      fetchProducts(filters);
    }
  }
</script>

<section class="bg-[#F9F5EF] py-20 px-8">
  <div class="max-w-[1400px] mx-auto">
    {#if isLoading}
      <!-- Loading state -->
      <div class="text-center py-8">
        <div class="animate-pulse text-[#8C3B0E]">Loading products...</div>
      </div>
    {:else if error}
      <!-- Error state -->
      <div class="text-center py-8 text-red-600">
        Error: {error}
        <button 
          on:click={() => fetchProducts(filters)}
          class="ml-4 bg-[#8C3B0E] text-white px-4 py-2 rounded-lg hover:bg-[#7A3209] transition-colors"
        >
          Retry
        </button>
      </div>
    {:else}
      <!-- Contador de productos -->
      <div class="mb-6 text-gray-600">
        Showing {filteredProducts.length} of {pagination.total || products.length} products
      </div>
      
      <!-- Product Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each filteredProducts as product (product.id)}
          <ProductCard
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
            productId={product.id}
            sellerId={product.sellerId}
            onViewDetails={() => openModal(product)}
            onAddToCart={() => handleAddToCart(product)}
            onBuyNow={() => handleBuyNow(product)}
          />
        {/each}
      </div>

      <!-- Empty state -->
      {#if filteredProducts.length === 0}
        <div class="text-center py-12">
          <p class="text-gray-600 text-lg">No products found matching your criteria.</p>
          <button 
            on:click={() => fetchProducts({})}
            class="mt-4 bg-[#8C3B0E] text-white px-6 py-2 rounded-lg hover:bg-[#7A3209] transition-colors"
          >
            Clear Filters
          </button>
        </div>
      {/if}
    {/if}
  </div>
</section>

<!-- Modal de Detalles del Producto -->
{#if isModalOpen && selectedProduct}
  <div 
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all duration-300"
    on:click={handleBackdropClick}
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto transform transition-transform duration-300 scale-100">
      <div class="flex flex-col md:flex-row">
        <!-- Image Section -->
        <div class="md:w-1/2">
          <img 
            src={selectedProduct.image} 
            alt={selectedProduct.name}
            class="w-full h-64 md:h-full object-cover"
          />
        </div>
        
        <!-- Content Section -->
        <div class="md:w-1/2 p-8 flex flex-col">
          <!-- Close Button -->
          <button 
            class="self-end p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 mb-4"
            on:click={closeModal}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6l12 12" stroke="#4B5563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          
          <!-- Product Info -->
          <div class="flex-1">
            <h2 class="text-3xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h2>
            <p class="text-2xl font-semibold text-[#8C3B0E] mb-4">{selectedProduct.price}</p>
            <p class="text-gray-600 mb-2 text-lg">{selectedProduct.description}</p>
            <p class="text-gray-700 mb-6">{selectedProduct.details}</p>
            
            <!-- Stock information -->
            <div class="mb-4">
              <span class="text-sm text-gray-600">Stock: {selectedProduct.stock} units</span>
            </div>
            
            <!-- Información del Vendedor -->
            {#if selectedSeller}
              <div class="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 class="font-semibold text-gray-800 mb-2">About the Artisan</h3>
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-[#8C3B0E] rounded-full flex items-center justify-center text-white font-medium">
                    {selectedSeller.firstName?.charAt(0)}
                  </div>
                  <div>
                    <p class="font-medium text-gray-800">
                      {selectedSeller.firstName} {selectedSeller.lastName}
                    </p>
                    <p class="text-sm text-gray-600">Verified Artisan</p>
                  </div>
                </div>
              </div>
            {/if}
            
            <!-- Additional Info -->
            <div class="space-y-3 mb-8">
              <div class="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#8C3B0E">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                <span class="text-gray-700">Handcrafted by Artisans</span>
              </div>
              <div class="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#8C3B0E">
                  <path d="M20 12V6a2 2 0 00-2-2H6a2 2 0 00-2 2v6m16 0l-8 4-8-4m16 0H4"/>
                </svg>
                <span class="text-gray-700">Free Shipping Worldwide</span>
              </div>
            </div>
          </div>
          
          <!-- Action Buttons -->
          <div class="flex gap-4 mb-4">
            <button 
              on:click={() => handleAddToCart(selectedProduct)}
              class="flex-1 bg-[#8C3B0E] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#7A3209] transition-colors duration-200"
            >
              Add to Cart
            </button>
            <button 
              on:click={() => handleBuyNow(selectedProduct)}
              class="flex-1 border-2 border-[#8C3B0E] text-[#8C3B0E] py-3 px-6 rounded-lg font-semibold hover:bg-[#8C3B0E] hover:text-white transition-colors duration-200"
            >
              Buy Now
            </button>
          </div>

          <!-- Message Seller Button -->
          {#if user && userRole !== 'seller' && selectedSeller}
            <div class="mb-6">
              <StartConversationButton 
                seller={selectedSeller}
                product={selectedProduct}
                {user}
                {userRole}
              />
            </div>
          {:else if !user}
            <div class="mb-6">
              <button
                on:click={() => {
                  closeModal();
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('showAuthModal'));
                  }
                }}
                class="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                </svg>
                Log in to Message Seller
              </button>
            </div>
          {/if}

          <!-- Reviews Section -->
          <div class="border-t border-gray-200 pt-6">
            <ProductReviews 
              productId={selectedProduct.id} 
              sellerId={selectedProduct.sellerId} 
            />
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}