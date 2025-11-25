<script>
  import logo from '$lib/assets/logo.png';
  import { onMount } from 'svelte';
  import ShoppingCart from './ShoppingCart.svelte';
  import { ShoppingBag } from 'lucide-svelte';
  import MessagesIcon from './Messaging/MessagesIcon.svelte';
  import MessagesModal from './Messaging/MessagesModal.svelte';
  
  export let user = null;
  export let userRole = null;
  export let onOpenAuth;
  export let onLogout;
  
  let isMenuOpen = false;
  let isUserMenuOpen = false;
  let isCartOpen = false;
  let isMessagesOpen = false;
  let cartItems = [];
  let unreadMessagesCount = 0;

  // Computed properties basadas en el sistema real del backend
  $: isSeller = userRole === 'seller';
  $: hasPendingRequest = user?.requestSeller === 'pending';
  $: canRequestSeller = user && !isSeller && user.requestSeller === 'none';
  $: showSellerDashboard = isSeller;
  $: showBecomeSeller = canRequestSeller;
  $: showPendingRequest = hasPendingRequest;

  function loadUserData() {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) {
        try {
          const parsedUser = JSON.parse(userData);
          user = parsedUser;
          userRole = parsedUser?.role;
          console.log('🔍 Header - User data loaded:', { 
            user, 
            userRole,
            requestSeller: user?.requestSeller,
            isSeller,
            hasPendingRequest,
            canRequestSeller
          });
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    }
  }

  function loadCart() {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        cartItems = JSON.parse(savedCart);
      }
    }
  }

  function loadUnreadCount() {
    // Esto normalmente se cargaría desde tu API
    // Por ahora, lo dejamos en 0 y se actualizará mediante eventos
    unreadMessagesCount = 0;
  }

  onMount(() => {
    loadUserData();
    loadCart();
    loadUnreadCount();
    
    // Escuchar eventos globales
    window.addEventListener('storage', loadUserData);
    window.addEventListener('userAuthChange', loadUserData);
    window.addEventListener('addToCart', (event) => {
      addToCart(event.detail);
    });
    window.addEventListener('newMessage', loadUnreadCount);
    window.addEventListener('showMessages', () => {
      isMessagesOpen = true;
    });
    
    return () => {
      window.removeEventListener('storage', loadUserData);
      window.removeEventListener('userAuthChange', loadUserData);
      window.removeEventListener('addToCart', () => {});
      window.removeEventListener('newMessage', loadUnreadCount);
      window.removeEventListener('showMessages', () => {});
    };
  });

  function addToCart(product) {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      alert('Please log in to add items to your cart');
      return;
    }

    const existingItem = cartItems.find(item => item.productId === product.productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({ ...product, quantity: 1 });
    }
    saveCart();
    
    console.log('✅ Product added to cart:', product.name);
  }

  function saveCart() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cartItems));
    }
  }

  $: if (user && user.role && userRole !== user.role) {
    userRole = user.role;
  }

  $: if (typeof window !== 'undefined' && !user) {
    loadUserData();
  }

  function handleLogout() {
    isUserMenuOpen = false;
    isMenuOpen = false;
    isMessagesOpen = false;
    // Limpiar carrito al hacer logout
    cartItems = [];
    localStorage.removeItem('cart');
    onLogout();
  }

  function gotoDashboard() {
    isUserMenuOpen = false;
    if (isSeller) {
      window.location.href = '/seller-dashboard';
    }
  }

  function gotoProfile() {
    isUserMenuOpen = false;
    window.location.href = '/profile';
  }

  function gotoSellerRequest() {
    isUserMenuOpen = false;
    window.location.href = '/become-seller';
  }

  function viewRequestStatus() {
    isUserMenuOpen = false;
    window.location.href = '/seller-request-status';
  }
</script>

<header class="fixed top-0 left-0 right-0 z-50 bg-[#8C3B0E] text-[#F9F5EF] shadow-md">
  <div class="max-w-[1920px] mx-auto px-6 md:px-20 py-4">
    <div class="flex items-center justify-between">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-4 sm:gap-5 hover:opacity-90 transition-opacity">
        <img src={logo} alt="WasiQhatu logo" class="w-10 h-10 object-contain rounded-md" />
        <span class="font-['Cormorant_Garamond'] text-2xl tracking-wide">WasiQhatu</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-10">
        <a href="/" class="hover:text-[#F2D5A0] transition-colors">Home</a>
        <a href="/products" class="hover:text-[#F2D5A0] transition-colors">Products</a>
        <a href="/about" class="hover:text-[#F2D5A0] transition-colors">About Us</a>
        <a href="/contact" class="hover:text-[#F2D5A0] transition-colors">Contact</a>
      </nav>

      <!-- Icons -->
      <div class="flex items-center gap-5 sm:gap-6">
        <!-- Cart Button -->
        <button
          class="p-2 hover:bg-[#7A3209] rounded-lg transition-colors relative"
          on:click={() => isCartOpen = true}
          aria-label="Shopping cart"
        >
          <ShoppingBag size={22} />
          {#if cartItems.length > 0}
            <span class="absolute -top-1 -right-1 bg-[#F2D5A0] text-[#3B1F0B] text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
              {cartItems.length}
            </span>
          {/if}
        </button>

        <!-- Messages Button -->
        {#if user}
          <MessagesIcon 
            {unreadMessagesCount} 
            on:click={() => isMessagesOpen = true}
          />
        {/if}

        <!-- User Menu (Desktop) -->
        {#if user}
          <div class="hidden md:flex relative">
            <button
              class="flex items-center gap-2 p-2 hover:bg-[#7A3209] rounded-lg transition-colors"
              on:click={() => isUserMenuOpen = !isUserMenuOpen}
              aria-label="User menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M20 21V19C20 16.79 18.21 15 16 15H8C5.79 15 4 16.79 4 19V21"
                  stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="#F9F5EF" stroke-width="1.5"
                  stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="text-sm">{user.firstName || user.name || 'User'}</span>
              {#if hasPendingRequest}
                <span class="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">Pending</span>
              {/if}
            </button>

            <!-- User Dropdown Menu -->
            {#if isUserMenuOpen}
              <div class="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
                <!-- Seller Dashboard (solo para sellers aprobados) -->
                {#if showSellerDashboard}
                  <button
                    on:click={gotoDashboard}
                    class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                    Seller Dashboard
                  </button>
                {/if}

                <!-- Become a Seller (solo para usuarios que pueden solicitar) -->
                {#if showBecomeSeller}
                  <button
                    on:click={gotoSellerRequest}
                    class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Become a Seller
                  </button>
                {/if}

                <!-- Pending Request Status -->
                {#if showPendingRequest}
                  <button
                    on:click={viewRequestStatus}
                    class="w-full text-left px-4 py-2 text-yellow-700 hover:bg-yellow-50 transition-colors flex items-center gap-2"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Seller Request Pending
                  </button>
                {/if}

                <!-- Messages -->
                <button
                  on:click={() => { isMessagesOpen = true; isUserMenuOpen = false; }}
                  class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                  </svg>
                  Messages
                  {#if unreadMessagesCount > 0}
                    <span class="bg-[#8C3B0E] text-white text-xs px-2 py-1 rounded-full ml-auto">
                      {unreadMessagesCount}
                    </span>
                  {/if}
                </button>

                <!-- Profile -->
                <button
                  on:click={gotoProfile}
                  class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  Profile
                </button>

                <hr class="my-1 border-gray-200">

                <!-- Log Out -->
                <button
                  on:click={handleLogout}
                  class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                  </svg>
                  Log Out
                </button>
              </div>
            {/if}
          </div>
        {:else}
          <button
            class="hidden md:flex p-2 hover:bg-[#7A3209] rounded-lg transition-colors"
            on:click={onOpenAuth}
            aria-label="User profile"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M20 21V19C20 16.79 18.21 15 16 15H8C5.79 15 4 16.79 4 19V21"
                stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="#F9F5EF" stroke-width="1.5"
                stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        {/if}

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden p-2 hover:bg-[#7A3209] rounded-lg transition-colors"
          on:click={() => isMenuOpen = !isMenuOpen}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 6h16" stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M4 12h16" stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M4 18h16" stroke="#F9F5EF" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile Menu -->
  {#if isMenuOpen}
    <div class="md:hidden bg-[#7A3209] text-[#F9F5EF] px-8 py-6 flex flex-col gap-4 animate-fadeIn">
      <a href="/" class="py-2 hover:text-[#F2D5A0] transition-colors" on:click={() => isMenuOpen = false}>Home</a>
      <a href="/products" class="py-2 hover:text-[#F2D5A0] transition-colors" on:click={() => isMenuOpen = false}>Products</a>
      <a href="/about" class="py-2 hover:text-[#F2D5A0] transition-colors" on:click={() => isMenuOpen = false}>About Us</a>
      <a href="/contact" class="py-2 hover:text-[#F2D5A0] transition-colors" on:click={() => isMenuOpen = false}>Contact</a>

      <hr class="my-2 border-t border-[#F9F5EF]/40" />

      {#if user}
        <div class="py-2 text-sm">
          Welcome, {user.firstName || user.name || 'User'}!
          {#if hasPendingRequest}
            <span class="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full ml-2">Pending</span>
          {/if}
        </div>
        
        <!-- Messages in Mobile Menu -->
        <button
          class="text-left py-2 hover:text-[#F2D5A0] transition-colors flex items-center gap-3"
          on:click={() => { isMessagesOpen = true; isMenuOpen = false; }}
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
          </svg>
          Messages
          {#if unreadMessagesCount > 0}
            <span class="bg-[#F2D5A0] text-[#3B1F0B] text-xs px-2 py-1 rounded-full ml-auto">
              {unreadMessagesCount}
            </span>
          {/if}
        </button>
        
        {#if showSellerDashboard}
          <a href="/seller-dashboard" class="text-sm hover:text-[#F2D5A0] transition-colors py-2" on:click={() => isMenuOpen = false}>
            Seller Dashboard
          </a>
        {/if}
        
        {#if showBecomeSeller}
          <a href="/become-seller" class="text-sm hover:text-[#F2D5A0] transition-colors py-2" on:click={() => isMenuOpen = false}>
            Become a Seller
          </a>
        {/if}
        
        {#if showPendingRequest}
          <a href="/seller-request-status" class="text-sm text-yellow-300 hover:text-yellow-200 transition-colors py-2" on:click={() => isMenuOpen = false}>
            Seller Request Pending
          </a>
        {/if}
        
        <a href="/profile" class="text-sm hover:text-[#F2D5A0] transition-colors py-2" on:click={() => isMenuOpen = false}>
          Profile
        </a>
        <button
          class="text-sm font-medium text-left hover:text-[#F2D5A0] transition-colors py-2"
          on:click={() => { handleLogout(); isMenuOpen = false; }}
        >
          Logout
        </button>
      {:else}
        <button
          class="text-sm font-medium text-left hover:text-[#F2D5A0] transition-colors py-2"
          on:click={() => { onOpenAuth(); isMenuOpen = false; }}
        >
          Login / Register
        </button>
      {/if}
    </div>
  {/if}
</header>

<!-- Shopping Cart Component -->
<ShoppingCart 
  isOpen={isCartOpen} 
  onClose={() => isCartOpen = false} 
/>

<!-- Messages Modal Component -->
<MessagesModal 
  isOpen={isMessagesOpen} 
  onClose={() => isMessagesOpen = false}
  {user}
  {userRole}
/>

<style>
  @keyframes fadeIn {
    from { 
      opacity: 0; 
      transform: translateY(-10px); 
    }
    to { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }
  
  .animate-fadeIn {
    animation: fadeIn 0.3s ease-out forwards;
  }
</style>