<script>
  import { Package, Eye, Star, PackageCheck, LayoutDashboard, MessageSquare, ShoppingBag, LogOut } from 'lucide-svelte';
  import AndeanPattern from '../../components/AndeanPattern.svelte';
  import { goto } from '$app/navigation';

  export let data;
  
  let isPending = data?.isSellerPending || false;
  let activeNav = 'dashboard'; // Estado para navegación activa

  const stats = [
    {
      icon: Package,
      label: 'Total Products',
      value: 24,
      iconBg: 'bg-[#F2D5A0]',
    },
    {
      icon: PackageCheck,
      label: 'Active Products',
      value: 18,
      iconBg: 'bg-[#F2D5A0]',
    },
    {
      icon: Eye,
      label: 'Total Views',
      value: '1,247',
      iconBg: 'bg-[#F2D5A0]',
    },
    {
      icon: Star,
      label: 'Average Rating',
      value: '4.8 ★',
      iconBg: 'bg-[#F2D5A0]',
    },
  ];

  function navigateTo(path, navItem) {
    activeNav = navItem;
    goto(path);
  }

  function handleBackToMarketplace() {
    goto('/');
  }

  // Datos de ejemplo para actividad reciente
  const recentActivities = [
    { action: 'New order received', product: 'Alpaca Wool Scarf', time: '2 hours ago' },
    { action: 'Product viewed', product: 'Ceramic Vase Set', time: '5 hours ago' },
    { action: 'Review received', product: 'Handwoven Textile', time: '1 day ago' },
  ];
</script>

<div class="min-h-screen bg-[#F9F5EF] relative">
  <!-- Subtle Andean Pattern Background -->
  <div class="fixed inset-0 opacity-[0.03] pointer-events-none">
    <AndeanPattern className="w-full h-full object-cover" />
  </div>

  <div class="relative flex">
    <!-- Left Sidebar Navigation -->
    <aside class="hidden lg:block w-72 min-h-screen bg-white/80 backdrop-blur-sm border-r border-[#D4A574]/30 sticky top-0">
      <div class="p-6">
        <!-- Logo Section -->
        <div class="flex flex-col items-center mb-8 pb-6 border-b border-[#D4A574]/30">
          <div class="w-16 h-16 bg-[#F2D5A0] rounded-xl flex items-center justify-center mb-3 shadow-md">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 3L4 7V11C4 16 7 20 12 21C17 20 20 16 20 11V7L12 3Z"
                fill="#8C3B0E"
                stroke="#8C3B0E"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path d="M12 8L9 10L12 12L15 10L12 8Z" fill="#3B1F0B" />
            </svg>
          </div>
          <h2 class="font-['Cormorant_Garamond'] text-[#3B1F0B] text-xl">
            Seller Portal
          </h2>
          <!-- Status Badge -->
          {#if isPending}
            <div class="mt-2">
              <span class="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                Pending Approval
              </span>
            </div>
          {/if}
          <!-- Decorative Line -->
          <div class="flex items-center gap-2 mt-3">
            <div class="w-8 h-[2px] bg-[#8C3B0E]" />
            <div class="w-2 h-2 bg-[#D4A574] rounded-full" />
            <div class="w-8 h-[2px] bg-[#8C3B0E]" />
          </div>
        </div>

        <!-- Navigation Items -->
        <nav class="space-y-2">
          <button
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 {activeNav === 'dashboard' ? 'bg-[#8C3B0E] text-[#F9F5EF] shadow-md' : 'text-[#3B1F0B] hover:bg-[#FAF3E0] hover:shadow-sm'}"
            on:click={() => navigateTo('/seller-dashboard', 'dashboard')}
          >
            <span class="{activeNav === 'dashboard' ? 'text-[#F2D5A0]' : 'text-[#8C3B0E]'}">
              <LayoutDashboard size={20} />
            </span>
            <span>Dashboard</span>
          </button>
          <button
            on:click={() => navigateTo('/seller-dashboard/products', 'products')}
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 {activeNav === 'products' ? 'bg-[#8C3B0E] text-[#F9F5EF] shadow-md' : 'text-[#3B1F0B] hover:bg-[#FAF3E0] hover:shadow-sm'}"
          >
            <span class="{activeNav === 'products' ? 'text-[#F2D5A0]' : 'text-[#8C3B0E]'}">
              <ShoppingBag size={20} />
            </span>
            <span>My Products</span>
          </button>
          <button
            on:click={() => navigateTo('/seller-dashboard/messages', 'messages')}
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 {activeNav === 'messages' ? 'bg-[#8C3B0E] text-[#F9F5EF] shadow-md' : 'text-[#3B1F0B] hover:bg-[#FAF3E0] hover:shadow-sm'}"
          >
            <span class="{activeNav === 'messages' ? 'text-[#F2D5A0]' : 'text-[#8C3B0E]'}">
              <MessageSquare size={20} />
            </span>
            <span>Messages</span>
          </button>
        </nav>

        <!-- Access Notice -->
        <div class="mt-8 p-4 bg-[#F2D5A0]/30 border border-[#D4A574]/40 rounded-lg">
          <p class="text-xs text-[#3B1F0B]/70 leading-relaxed">
            <span class="block mb-1 font-semibold">🔒 Seller Access</span>
            This portal is restricted to approved sellers only.
          </p>
        </div>

        <!-- Back to Marketplace -->
        <button
          on:click={handleBackToMarketplace}
          class="mt-6 w-full px-4 py-3 bg-[#FAF3E0] hover:bg-[#F2D5A0] text-[#8C3B0E] rounded-lg transition-colors text-sm border border-[#D4A574]/40 flex items-center justify-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Back to Marketplace
        </button>
      </div>
    </aside>

    <!-- Mobile Navigation Bar -->
    <div class="lg:hidden fixed top-0 left-0 right-0 z-20 bg-white/90 backdrop-blur-md border-b border-[#D4A574]/30 p-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-[#F2D5A0] rounded-lg flex items-center justify-center shadow-md">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 3L4 7V11C4 16 7 20 12 21C17 20 20 16 20 11V7L12 3Z"
                fill="#8C3B0E"
                stroke="#8C3B0E"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path d="M12 8L9 10L12 12L15 10L12 8Z" fill="#3B1F0B" />
            </svg>
          </div>
          <div>
            <h2 class="font-['Cormorant_Garamond'] text-[#3B1F0B] text-lg">
              Seller Portal
            </h2>
            {#if isPending}
              <span class="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">
                Pending
              </span>
            {/if}
          </div>
        </div>
        <button
          on:click={handleBackToMarketplace}
          class="text-[#8C3B0E] hover:text-[#6B2E0E] text-sm flex items-center gap-1"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Marketplace
        </button>
      </div>
      <!-- Mobile Nav Items -->
      <div class="flex gap-2 mt-4">
        <button 
          class="flex-1 px-3 py-2 {activeNav === 'dashboard' ? 'bg-[#8C3B0E] text-[#F9F5EF]' : 'bg-[#FAF3E0] text-[#3B1F0B] hover:bg-[#F2D5A0]'} rounded-lg text-sm font-medium transition-colors"
          on:click={() => navigateTo('/seller-dashboard', 'dashboard')}
        >
          Dashboard
        </button>
        <button 
          class="flex-1 px-3 py-2 {activeNav === 'products' ? 'bg-[#8C3B0E] text-[#F9F5EF]' : 'bg-[#FAF3E0] text-[#3B1F0B] hover:bg-[#F2D5A0]'} rounded-lg text-sm transition-colors"
          on:click={() => navigateTo('/seller-dashboard/products', 'products')}
        >
          Products
        </button>
        <button 
          class="flex-1 px-3 py-2 {activeNav === 'messages' ? 'bg-[#8C3B0E] text-[#F9F5EF]' : 'bg-[#FAF3E0] text-[#3B1F0B] hover:bg-[#F2D5A0]'} rounded-lg text-sm transition-colors"
          on:click={() => navigateTo('/seller-dashboard/messages', 'messages')}
        >
          Messages
        </button>
      </div>
    </div>

    <!-- Main Content Area -->
    <main class="flex-1 p-6 md:p-8 lg:p-12 pt-32 lg:pt-12">
      <div class="max-w-7xl mx-auto">
        <!-- Pending Approval Banner -->
        {#if isPending}
          <div class="mb-8 bg-gradient-to-r from-[#D4A574] to-[#F2D5A0] rounded-xl shadow-lg p-6 border-2 border-[#8C3B0E]/20">
            <div class="flex items-start gap-4">
              <div class="p-3 bg-white/80 rounded-lg">
                <svg class="w-6 h-6 text-[#8C3B0E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-[#3B1F0B] text-xl mb-2">
                  Seller: Pending Approval
                </h3>
                <p class="text-[#3B1F0B]/80 text-base leading-relaxed">
                  Your artisan shop is being reviewed. We'll notify you once approved. 
                  Meanwhile, you can prepare your product listings and explore the dashboard.
                </p>
              </div>
            </div>
          </div>
        {/if}

        <!-- Page Header -->
        <div class="mb-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-2 h-8 bg-[#8C3B0E] rounded-full"></div>
            <h1 class="font-['Cormorant_Garamond'] text-[#3B1F0B] text-4xl md:text-5xl">
              Seller Dashboard
            </h1>
          </div>
          <p class="text-[#3B1F0B]/70 text-lg ml-5 font-['Lora']">
            Manage your artisan shop and track performance.
          </p>
          
          <!-- Decorative divider -->
          <div class="flex items-center gap-3 mt-6 ml-5">
            <div class="w-16 h-[2px] bg-[#D4A574]" />
            <div class="w-2 h-2 bg-[#8C3B0E] rounded-full" />
            <div class="w-32 h-[2px] bg-[#D4A574]" />
          </div>
        </div>

        <!-- Statistics Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {#each stats as stat}
            <div class="bg-[#FAF3E0] rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-[#D4A574]/30">
              <div class="flex items-start justify-between mb-4">
                <div class="{stat.iconBg} p-3 rounded-lg">
                  <svelte:component this={stat.icon} class="w-6 h-6 text-[#8C3B0E]" />
                </div>
                <!-- Decorative corner accent -->
                <div class="flex gap-1">
                  <div class="w-1 h-1 bg-[#8C3B0E] rounded-full"></div>
                  <div class="w-1 h-1 bg-[#D4A574] rounded-full"></div>
                </div>
              </div>
              <p class="text-[#3B1F0B]/70 mb-2 text-sm">{stat.label}</p>
              <p class="text-[#3B1F0B] text-3xl">{stat.value}</p>
            </div>
          {/each}
        </div>

        <!-- Additional Content -->
        <div class="mt-10 bg-white/60 backdrop-blur-sm rounded-xl shadow-md p-8 border border-[#D4A574]/30">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-1.5 h-6 bg-[#8C3B0E] rounded-full"></div>
            <h2 class="font-['Cormorant_Garamond'] text-[#3B1F0B] text-2xl">
              Recent Activity
            </h2>
          </div>
          
          <div class="space-y-4">
            <!-- Activity Items -->
            {#each recentActivities as activity, index}
              <div class="flex items-start gap-4 p-4 bg-[#FAF3E0] rounded-lg hover:shadow-md transition-shadow">
                <div class="w-2 h-2 bg-[#8C3B0E] rounded-full mt-2 flex-shrink-0"></div>
                <div class="flex-1 min-w-0">
                  <p class="text-[#3B1F0B] font-medium truncate">{activity.action}</p>
                  <p class="text-[#3B1F0B]/70 text-sm truncate">{activity.product}</p>
                </div>
                <span class="text-[#3B1F0B]/50 text-sm whitespace-nowrap flex-shrink-0">
                  {activity.time}
                </span>
              </div>
            {/each}
          </div>

          <!-- Empty State (opcional) -->
          {#if recentActivities.length === 0}
            <div class="text-center py-8">
              <div class="bg-[#F2D5A0] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Package class="w-6 h-6 text-[#8C3B0E]" />
              </div>
              <h3 class="text-[#3B1F0B] text-lg font-semibold mb-2">No recent activity</h3>
              <p class="text-[#3B1F0B]/70">Your recent activities will appear here</p>
            </div>
          {/if}
        </div>

        <!-- Quick Actions -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <button 
            on:click={() => navigateTo('/seller-dashboard/products/new', 'products')}
            class="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-[#D4A574]/30 hover:shadow-md transition-all hover:border-[#8C3B0E]/50 group"
          >
            <div class="flex items-center gap-3">
              <div class="bg-[#F2D5A0] p-3 rounded-lg group-hover:bg-[#8C3B0E] transition-colors">
                <ShoppingBag class="w-6 h-6 text-[#8C3B0E] group-hover:text-[#F2D5A0] transition-colors" />
              </div>
              <div class="text-left">
                <h3 class="font-semibold text-[#3B1F0B]">Add New Product</h3>
                <p class="text-[#3B1F0B]/70 text-sm">List a new handmade item</p>
              </div>
            </div>
          </button>

          <button 
            on:click={() => navigateTo('/seller-dashboard/messages', 'messages')}
            class="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-[#D4A574]/30 hover:shadow-md transition-all hover:border-[#8C3B0E]/50 group"
          >
            <div class="flex items-center gap-3">
              <div class="bg-[#F2D5A0] p-3 rounded-lg group-hover:bg-[#8C3B0E] transition-colors">
                <MessageSquare class="w-6 h-6 text-[#8C3B0E] group-hover:text-[#F2D5A0] transition-colors" />
              </div>
              <div class="text-left">
                <h3 class="font-semibold text-[#3B1F0B]">View Messages</h3>
                <p class="text-[#3B1F0B]/70 text-sm">Check customer inquiries</p>
              </div>
            </div>
          </button>

          <button 
            on:click={() => navigateTo('/seller-dashboard/analytics', 'analytics')}
            class="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-[#D4A574]/30 hover:shadow-md transition-all hover:border-[#8C3B0E]/50 group"
          >
            <div class="flex items-center gap-3">
              <div class="bg-[#F2D5A0] p-3 rounded-lg group-hover:bg-[#8C3B0E] transition-colors">
                <Eye class="w-6 h-6 text-[#8C3B0E] group-hover:text-[#F2D5A0] transition-colors" />
              </div>
              <div class="text-left">
                <h3 class="font-semibold text-[#3B1F0B]">View Analytics</h3>
                <p class="text-[#3B1F0B]/70 text-sm">See shop performance</p>
              </div>
            </div>
          </button>
        </div>

        <!-- Artisan-inspired Footer Message -->
        <div class="mt-12 text-center">
          <div class="inline-flex items-center gap-3 px-6 py-3 bg-[#F2D5A0]/40 rounded-full">
            <div class="w-1.5 h-1.5 bg-[#8C3B0E] rounded-full"></div>
            <p class="text-[#3B1F0B]/70 text-sm font-['Lora']">
              Handcrafted with pride in Latin America
            </p>
            <div class="w-1.5 h-1.5 bg-[#8C3B0E] rounded-full"></div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>