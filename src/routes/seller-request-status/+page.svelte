<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  let user = null;
  let isLoading = true;

  onMount(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) {
        user = JSON.parse(userData);
        
        // Redirigir si no tiene solicitud pendiente
        if (user.requestSeller !== 'pending') {
          if (user.role === 'seller') {
            goto('/seller-dashboard');
          } else {
            goto('/become-seller');
          }
        }
      } else {
        goto('/auth');
      }
      isLoading = false;
    }
  });

  function goBack() {
    window.history.back();
  }
</script>

<div class="min-h-screen bg-[#F9F5EF] py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md mx-auto">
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
      
      <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>
      
      <h1 class="text-3xl font-serif font-bold text-[#3B1F0B] mb-4">
        Request Under Review
      </h1>
      <p class="text-gray-600">
        Your seller request is being reviewed by our team.
      </p>
    </div>

    {#if !isLoading && user}
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <!-- Status -->
        <div class="text-center mb-6">
          <div class="inline-flex items-center px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 text-sm font-medium mb-4">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Pending Approval
          </div>
          <p class="text-sm text-gray-600">
            Submitted on {new Date(user.updatedAt || user.createdAt).toLocaleDateString()}
          </p>
        </div>

        <!-- Next Steps -->
        <div class="border-t border-gray-200 pt-6">
          <h3 class="font-semibold text-gray-900 mb-4">What's Next?</h3>
          <ul class="space-y-3 text-sm text-gray-600">
            <li class="flex items-start">
              <svg class="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <span>We'll review your application within 2-3 business days</span>
            </li>
            <li class="flex items-start">
              <svg class="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <span>You'll receive an email notification once a decision is made</span>
            </li>
            <li class="flex items-start">
              <svg class="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <span>If approved, you'll gain access to the Seller Dashboard</span>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="border-t border-gray-200 pt-6 mt-6">
          <p class="text-sm text-gray-600 text-center">
            Questions? Contact us at{' '}
            <a href="mailto:sellers@wasiqhatu.com" class="text-[#8C3B0E] hover:underline">
              sellers@wasiqhatu.com
            </a>
          </p>
        </div>
      </div>
    {/if}
  </div>
</div>