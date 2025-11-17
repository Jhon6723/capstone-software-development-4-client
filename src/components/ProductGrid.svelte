<script>
  import ProductCard from './ProductCard.svelte';
  import ProductReviews from './ProductReviews.svelte';
  
  export let filters = {}; // Recibe filtros como prop
  
  let selectedProduct = null;
  let isModalOpen = false;
  
  const products = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1632649027900-389e810204e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHRleHRpbGUlMjBjcmFmdHxlbnwxfHx8fDE3NjEzMzg3MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Handwoven Textile',
      price: '$89.00',
      priceValue: 89,
      category: 'textiles',
      description: 'Traditional Andean woven textile with geometric patterns',
      details: 'Made by skilled artisans from the Andes mountains using ancestral weaving techniques passed down through generations.',
      sellerId: 'seller123'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1760764541302-e3955fbc6b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcG90dGVyeSUyMGNlcmFtaWN8ZW58MXx8fHwxNzYxMzM4NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Artisan Ceramic Bowl',
      price: '$65.00',
      priceValue: 65,
      category: 'ceramics',
      description: 'Hand-thrown ceramic with traditional glaze techniques',
      details: 'Each piece is uniquely handcrafted using traditional methods that date back centuries in Latin American pottery.',
      sellerId: 'seller456'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1572796078439-ad087023b3b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMGJhc2tldCUyMGhhbmRjcmFmdHxlbnwxfHx8fDE3NjEzMTQ4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Woven Basket Set',
      price: '$52.00',
      priceValue: 52,
      category: 'natural-fibers',
      description: 'Natural fiber baskets crafted using ancestral techniques',
      details: 'Woven from sustainable natural fibers harvested locally, these baskets represent generations of craftsmanship.',
      sellerId: 'seller789'
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1682316967717-16b32a406559?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwaGFuZG1hZGUlMjBiYWd8ZW58MXx8fHwxNzYxMzM4NzAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      name: 'Leather Artisan Bag',
      price: '$125.00',
      priceValue: 125,
      category: 'leather',
      description: 'Hand-stitched leather bag with traditional embossing',
      details: 'Crafted from premium full-grain leather with intricate embossing patterns inspired by ancient cultural motifs.',
      sellerId: 'seller101'
    }
  ];

  // Filtrar productos basado en los filtros aplicados
  $: filteredProducts = products.filter(product => {
    // Filtro por categoría
    if (filters.category && product.category !== filters.category) {
      return false;
    }
    
    // Filtro por precio mínimo
    if (filters.minPrice && product.priceValue < filters.minPrice) {
      return false;
    }
    
    // Filtro por precio máximo
    if (filters.maxPrice && product.priceValue > filters.maxPrice) {
      return false;
    }
    
    return true;
  });

  function openModal(product) {
    selectedProduct = product;
    isModalOpen = true;
  }

  function closeModal() {
    isModalOpen = false;
    selectedProduct = null;
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }

  function handleAddToCart(product) {
    // Disparar evento global para que el Header/carrito lo capture
    window.dispatchEvent(new CustomEvent('addToCart', {
      detail: product
    }));
  }

  function handleBuyNow(product) {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      window.dispatchEvent(new CustomEvent('showAuthModal'));
      return;
    }
    
    // Lógica directa de compra
    console.log('Buy now:', product);
    alert(`Proceeding to checkout for: ${product.name}`);
  }
</script>

<section class="bg-[#F9F5EF] py-20 px-8">
  <div class="max-w-[1400px] mx-auto">
    <!-- Contador de productos -->
    <div class="mb-6 text-gray-600">
      Showing {filteredProducts.length} of {products.length} products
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
          <div class="flex gap-4 mb-8">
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