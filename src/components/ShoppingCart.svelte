<script>
  import { X, Plus, Minus, ShoppingBag } from 'lucide-svelte';
  import { onMount } from 'svelte';

  export let isOpen = false;
  export let onClose = () => {};

  let cartItems = [];

  onMount(() => {
    loadCart();
    
    // Escuchar eventos de agregar al carrito
    window.addEventListener('addToCart', (event) => {
      addToCart(event.detail);
    });
  });

  function loadCart() {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        cartItems = JSON.parse(savedCart);
      }
    }
  }

  function saveCart() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    }
  }

  function addToCart(product) {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      // Mostrar mensaje en lugar de abrir login
      alert('Please log in to add items to cart');
      return;
    }

    const existingItem = cartItems.find(item => item.productId === product.productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({ ...product, quantity: 1 });
    }
    saveCart();
    
    // Cerrar modal después de agregar
    setTimeout(() => {
      onClose();
    }, 1000);
  }

  function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.productId !== productId);
    saveCart();
  }

  function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    
    const item = cartItems.find(item => item.productId === productId);
    if (item) {
      item.quantity = newQuantity;
      saveCart();
    }
  }

  function getTotalPrice() {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return total + (price * item.quantity);
    }, 0);
  }

  function handleCheckout() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      alert('Please log in to checkout');
      return;
    }
    
    alert('Proceeding to checkout...');
  }
</script>

{#if isOpen}
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all duration-300">
    <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 max-h-[80vh] overflow-hidden">
      <div class="p-6">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <ShoppingBag size={24} />
            Shopping Cart
          </h3>
          <button on:click={onClose} class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <!-- Cart Items -->
        <div class="space-y-4 max-h-96 overflow-y-auto">
          {#if cartItems.length === 0}
            <div class="text-center py-8 text-gray-500">
              <ShoppingBag size={48} class="mx-auto mb-3 text-gray-300" />
              <p>Your cart is empty</p>
            </div>
          {:else}
            {#each cartItems as item}
              <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <img src={item.image} alt={item.name} class="w-16 h-16 object-cover rounded" />
                <div class="flex-1">
                  <h4 class="font-semibold text-gray-900 text-sm">{item.name}</h4>
                  <p class="text-[#8C3B0E] font-semibold">{item.price}</p>
                  <div class="flex items-center gap-2 mt-2">
                    <button 
                      on:click={() => updateQuantity(item.productId, item.quantity - 1)}
                      class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                    >
                      <Minus size={12} />
                    </button>
                    <span class="text-sm w-8 text-center">{item.quantity}</span>
                    <button 
                      on:click={() => updateQuantity(item.productId, item.quantity + 1)}
                      class="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
                <button 
                  on:click={() => removeFromCart(item.productId)}
                  class="p-1 hover:bg-red-100 rounded transition-colors"
                >
                  <X size={16} class="text-red-500" />
                </button>
              </div>
            {/each}
          {/if}
        </div>

        <!-- Footer -->
        {#if cartItems.length > 0}
          <div class="border-t border-gray-200 pt-4 mt-4">
            <div class="flex justify-between items-center mb-4">
              <span class="font-semibold text-gray-900">Total:</span>
              <span class="text-xl font-bold text-[#8C3B0E]">${getTotalPrice().toFixed(2)}</span>
            </div>
            <button 
              on:click={handleCheckout}
              class="w-full bg-[#8C3B0E] text-white py-3 rounded-lg hover:bg-[#7A3209] transition-colors font-semibold"
            >
              Checkout
            </button>
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}