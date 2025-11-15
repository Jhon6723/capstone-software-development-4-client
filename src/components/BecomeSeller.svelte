<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  let isLoading = false;
  let message = '';
  let messageType = ''; // 'success' | 'error'
  let user = null;

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  onMount(() => {
    // Cargar datos del usuario
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) {
        user = JSON.parse(userData);
        console.log('👤 User data:', user);
        
        // Verificar si ya es seller o tiene solicitud pendiente
        if (user.role === 'seller') {
          showMessage('You are already a seller!', 'success');
          setTimeout(() => goto('/seller-dashboard'), 2000);
          return;
        }
        
        if (user.requestSeller === 'pending') {
          showMessage('You already have a pending seller request.', 'error');
          setTimeout(() => goto('/seller-request-status'), 2000);
          return;
        }
        
        if (user.requestSeller === 'approved') {
          showMessage('Your seller request has been approved!', 'success');
          setTimeout(() => goto('/seller-dashboard'), 2000);
          return;
        }
      } else {
        // Si no hay usuario, redirigir al login
        goto('/auth');
      }
    }
  });

  function showMessage(text, type) {
    message = text;
    messageType = type;
    setTimeout(() => {
      message = '';
      messageType = '';
    }, 5000);
  }

  async function requestSellerStatus() {
    if (isLoading) return;

    isLoading = true;
    message = '';

    try {
      const token = localStorage.getItem('jwt_token');
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(`${API_URL}/api/users/request-seller`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit seller request');
      }

      showMessage('Seller request submitted successfully! Your request is now pending approval.', 'success');
      
      // Actualizar datos del usuario en localStorage
      if (data.data?.user) {
        localStorage.setItem('user', JSON.stringify(data.data.user));
        user = data.data.user;
        
        // Disparar evento para actualizar el header
        window.dispatchEvent(new CustomEvent('userAuthChange'));
      }

      // Redirigir después de 2 segundos
      setTimeout(() => {
        goto('/seller-request-status');
      }, 2000);

    } catch (error) {
      console.error('❌ Seller request error:', error);
      showMessage(error.message || 'Failed to submit seller request. Please try again.', 'error');
    } finally {
      isLoading = false;
    }
  }

  function goBack() {
    window.history.back();
  }
</script>

<div class="min-h-screen bg-[#F9F5EF] py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-2xl mx-auto">
    <!-- Header -->
    <div class="text-center mb-12">
      <button
        on:click={goBack}
        class="inline-flex items-center text-sm font-medium text-[#8C3B0E] hover:text-[#7A3209] mb-6 transition-colors"
      >
        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
        </svg>
        Back
      </button>
      
      <h1 class="text-4xl font-serif font-bold text-[#3B1F0B] mb-4">
        Become a Seller
      </h1>
      <p class="text-lg text-gray-600 max-w-md mx-auto">
        Join our community of artisans and start selling your handmade products on WasiQhatu.
      </p>
    </div>

    <!-- Message -->
    {#if message}
      <div
        class={`mb-8 p-4 rounded-lg border ${
          messageType === 'success'
            ? 'bg-green-50 border-green-200 text-green-700'
            : 'bg-red-50 border-red-200 text-red-700'
        }`}
      >
        <div class="flex items-center">
          {#if messageType === 'success'}
            <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
          {:else}
            <svg class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
            </svg>
          {/if}
          <span class="font-medium">{message}</span>
        </div>
      </div>
    {/if}

    <!-- Benefits Section -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
      <h2 class="text-2xl font-serif font-semibold text-[#3B1F0B] mb-6 text-center">
        Why Sell on WasiQhatu?
      </h2>
      
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0 w-8 h-8 bg-[#8C3B0E] rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-gray-900 mb-1">Reach More Customers</h3>
            <p class="text-sm text-gray-600">Connect with buyers who appreciate handmade products</p>
          </div>
        </div>

        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0 w-8 h-8 bg-[#8C3B0E] rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-gray-900 mb-1">Secure Platform</h3>
            <p class="text-sm text-gray-600">Safe and reliable payment processing</p>
          </div>
        </div>

        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0 w-8 h-8 bg-[#8C3B0E] rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-gray-900 mb-1">Easy Management</h3>
            <p class="text-sm text-gray-600">Simple tools to manage your products and orders</p>
          </div>
        </div>

        <div class="flex items-start space-x-3">
          <div class="flex-shrink-0 w-8 h-8 bg-[#8C3B0E] rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-gray-900 mb-1">Analytics</h3>
            <p class="text-sm text-gray-600">Track your sales and understand your customers</p>
          </div>
        </div>
      </div>

      <!-- Requirements -->
      <div class="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h3 class="font-semibold text-amber-800 mb-3 flex items-center">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
          </svg>
          Requirements
        </h3>
        <ul class="text-sm text-amber-700 space-y-2">
          <li class="flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Products must be handmade or artisan-crafted
          </li>
          <li class="flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            High-quality product photos required
          </li>
          <li class="flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Clear and honest product descriptions
          </li>
          <li class="flex items-center">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Reasonable shipping times
          </li>
        </ul>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
      <h2 class="text-2xl font-serif font-semibold text-[#3B1F0B] mb-4">
        Ready to Start Selling?
      </h2>
      <p class="text-gray-600 mb-6 max-w-md mx-auto">
        Submit your request to become a seller. Our team will review your application and get back to you within 2-3 business days.
      </p>

      <button
        on:click={requestSellerStatus}
        disabled={isLoading}
        class="w-full max-w-xs mx-auto bg-[#8C3B0E] text-white py-4 px-8 rounded-lg hover:bg-[#7A3209] disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg"
      >
        {#if isLoading}
          <div class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Submitting Request...
          </div>
        {:else}
          Request Seller Status
        {/if}
      </button>

      <p class="text-xs text-gray-500 mt-4">
        By submitting, you agree to our Seller Terms and Conditions
      </p>
    </div>

    <!-- FAQ Section -->
    <div class="mt-12">
      <h3 class="text-xl font-semibold text-[#3B1F0B] mb-6 text-center">Frequently Asked Questions</h3>
      <div class="space-y-4">
        <div class="bg-white rounded-lg border border-gray-200 p-6">
          <h4 class="font-semibold text-gray-900 mb-2">How long does approval take?</h4>
          <p class="text-sm text-gray-600">Typically 2-3 business days. We'll notify you via email once your request is reviewed.</p>
        </div>
        <div class="bg-white rounded-lg border border-gray-200 p-6">
          <h4 class="font-semibold text-gray-900 mb-2">Are there any fees?</h4>
          <p class="text-sm text-gray-600">There are no upfront fees. We charge a small commission on successful sales.</p>
        </div>
        <div class="bg-white rounded-lg border border-gray-200 p-6">
          <h4 class="font-semibold text-gray-900 mb-2">What can I sell?</h4>
          <p class="text-sm text-gray-600">Handmade products, artisan crafts, and unique items that you create yourself.</p>
        </div>
      </div>
    </div>
  </div>
</div>