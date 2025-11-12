<script>
  import { Package, Eye, Star, PackageCheck, LayoutDashboard, MessageSquare, ShoppingBag } from 'lucide-svelte';
  import AndeanPattern from './AndeanPattern.svelte';
  import { goto } from '$app/navigation';

  export let isPending = false;
  export let onBackToMarketplace;

  // Datos de ejemplo para las estadísticas
  const stats = [
    {
      icon: Package,
      label: 'Total de Productos',
      value: 24,
      iconBg: 'bg-[#F2D5A0]',
    },
    {
      icon: PackageCheck,
      label: 'Productos Activos',
      value: 18,
      iconBg: 'bg-[#F2D5A0]',
    },
    {
      icon: Eye,
      label: 'Vistas Totales',
      value: '1,247',
      iconBg: 'bg-[#F2D5A0]',
    },
    {
      icon: Star,
      label: 'Calificación Promedio',
      value: '4.8 ★',
      iconBg: 'bg-[#F2D5A0]',
    },
  ];

  // Estado para la navegación
  let activeNav = 'dashboard';

  // Función para manejar la navegación
  function handleNavigation(section) {
    activeNav = section;
    switch(section) {
      case 'products':
        goto('/seller-dashboard/products');
        break;
      case 'messages':
        goto('/seller-dashboard/messages');
        break;
      case 'dashboard':
        goto('/seller-dashboard');
        break;
    }
  }

  // Función para volver al marketplace
  function handleBackToMarketplace() {
    if (onBackToMarketplace) {
      onBackToMarketplace();
    } else {
      goto('/');
    }
  }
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
            Portal de Vendedor
          </h2>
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
            on:click={() => handleNavigation('dashboard')}
          >
            <span class="{activeNav === 'dashboard' ? 'text-[#F2D5A0]' : 'text-[#8C3B0E]'}">
              <LayoutDashboard size={20} />
            </span>
            <span>Panel</span>
          </button>
          <button
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 {activeNav === 'products' ? 'bg-[#8C3B0E] text-[#F9F5EF] shadow-md' : 'text-[#3B1F0B] hover:bg-[#FAF3E0] hover:shadow-sm'}"
            on:click={() => handleNavigation('products')}
          >
            <span class="{activeNav === 'products' ? 'text-[#F2D5A0]' : 'text-[#8C3B0E]'}">
              <ShoppingBag size={20} />
            </span>
            <span>Mis Productos</span>
          </button>
          <button
            class="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 {activeNav === 'messages' ? 'bg-[#8C3B0E] text-[#F9F5EF] shadow-md' : 'text-[#3B1F0B] hover:bg-[#FAF3E0] hover:shadow-sm'}"
            on:click={() => handleNavigation('messages')}
          >
            <span class="{activeNav === 'messages' ? 'text-[#F2D5A0]' : 'text-[#8C3B0E]'}">
              <MessageSquare size={20} />
            </span>
            <span>Mensajes</span>
          </button>
        </nav>

        <!-- Access Notice -->
        <div class="mt-8 p-4 bg-[#F2D5A0]/30 border border-[#D4A574]/40 rounded-lg">
          <p class="text-xs text-[#3B1F0B]/70 leading-relaxed">
            <span class="block mb-1">🔒 Acceso de Vendedor</span>
            Este portal está restringido solo para vendedores aprobados.
          </p>
        </div>

        <!-- Back to Marketplace -->
        <button
          on:click={handleBackToMarketplace}
          class="mt-6 w-full px-4 py-3 bg-[#FAF3E0] hover:bg-[#F2D5A0] text-[#8C3B0E] rounded-lg transition-colors text-sm border border-[#D4A574]/40"
        >
          ← Volver al Marketplace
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
            <h2 class="font-['Cormorant_Garamond'] text-[#3B1F0B]">
              Seller Portal
            </h2>
          </div>
        </div>
        <button
          on:click={handleBackToMarketplace}
          class="text-[#8C3B0E] hover:text-[#6B2E0E] text-sm"
        >
          ← Marketplace
        </button>
      </div>
      <!-- Mobile Nav Items -->
      <div class="flex gap-2 mt-4">
        <button 
          class="flex-1 px-3 py-2 {activeNav === 'dashboard' ? 'bg-[#8C3B0E] text-[#F9F5EF]' : 'bg-[#FAF3E0] text-[#3B1F0B] hover:bg-[#F2D5A0]'} rounded-lg text-sm transition-colors"
          on:click={() => handleNavigation('dashboard')}
        >
          Panel
        </button>
        <button 
          class="flex-1 px-3 py-2 {activeNav === 'products' ? 'bg-[#8C3B0E] text-[#F9F5EF]' : 'bg-[#FAF3E0] text-[#3B1F0B] hover:bg-[#F2D5A0]'} rounded-lg text-sm transition-colors"
          on:click={() => handleNavigation('products')}
        >
          Productos
        </button>
        <button 
          class="flex-1 px-3 py-2 {activeNav === 'messages' ? 'bg-[#8C3B0E] text-[#F9F5EF]' : 'bg-[#FAF3E0] text-[#3B1F0B] hover:bg-[#F2D5A0]'} rounded-lg text-sm transition-colors"
          on:click={() => handleNavigation('messages')}
        >
          Mensajes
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
                  Vendedor: Aprobación Pendiente
                </h3>
                <p class="text-[#3B1F0B]/80 text-base leading-relaxed">
                  Tu tienda artesanal está siendo revisada. Te notificaremos una vez que seas aprobado. 
                  Mientras tanto, puedes preparar tus listados de productos y explorar el panel.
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
              Panel de Vendedor
            </h1>
          </div>
          <p class="text-[#3B1F0B]/70 text-lg ml-5 font-['Lora']">
            Gestiona tu tienda artesanal y rastrea el rendimiento.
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
              Actividad Reciente
            </h2>
          </div>
          
          <div class="space-y-4">
            <!-- Activity Items -->
            {#each [
              { action: 'Nueva orden recibida', product: 'Bufanda de Lana de Alpaca', time: 'hace 2 horas' },
              { action: 'Producto visto', product: 'Set de Jarrones de Cerámica', time: 'hace 5 horas' },
              { action: 'Reseña recibida', product: 'Textil Tejido a Mano', time: 'hace 1 día' },
            ] as activity, index}
              <div class="flex items-start gap-4 p-4 bg-[#FAF3E0] rounded-lg hover:shadow-md transition-shadow">
                <div class="w-2 h-2 bg-[#8C3B0E] rounded-full mt-2"></div>
                <div class="flex-1">
                  <p class="text-[#3B1F0B]">{activity.action}</p>
                  <p class="text-[#3B1F0B]/70 text-sm">{activity.product}</p>
                </div>
                <span class="text-[#3B1F0B]/50 text-sm whitespace-nowrap">
                  {activity.time}
                </span>
              </div>
            {/each}
          </div>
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