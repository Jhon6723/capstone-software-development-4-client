<script>
  import { onMount } from 'svelte';
  import { Star, MessageCircle } from 'lucide-svelte';

  export let productId;
  export let sellerId;
  
  let reviews = [];
  let userReview = null;
  let showReviewForm = false;
  let isLoading = false;
  let message = '';
  let messageType = '';

  // Form state
  let ratingProduct = 0;
  let ratingSeller = 0;
  let hoverRatingProduct = 0;
  let hoverRatingSeller = 0;

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  onMount(async () => {
    await loadReviews();
    await checkUserReview();
  });

  async function loadReviews() {
    try {
      const response = await fetch(`${API_URL}/api/reviews`);
      const data = await response.json();
      
      if (data.success) {
        // Filtrar reviews para este producto
        reviews = data.data.filter(review => review.productId === productId);
      }
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  }

  async function checkUserReview() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) return;

    try {
      const allReviews = await fetch(`${API_URL}/api/reviews`).then(r => r.json());
      if (allReviews.success) {
        userReview = allReviews.data.find(review => 
          review.productId === productId && review.buyerId === user.id
        );
      }
    } catch (error) {
      console.error('Error checking user review:', error);
    }
  }

  function showMessage(text, type) {
    message = text;
    messageType = type;
    setTimeout(() => {
      message = '';
      messageType = '';
    }, 4000);
  }

  async function submitReview() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      showMessage('Please log in to submit a review', 'error');
      return;
    }

    if (ratingProduct === 0 || ratingSeller === 0) {
      showMessage('Please provide both product and seller ratings', 'error');
      return;
    }

    isLoading = true;

    try {
      const token = localStorage.getItem('jwt_token');
      const response = await fetch(`${API_URL}/api/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId,
          sellerId,
          ratingProduct,
          ratingSeller
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit review');
      }

      showMessage('Review submitted successfully!', 'success');
      showReviewForm = false;
      await loadReviews();
      await checkUserReview();
      
      // Reset form
      ratingProduct = 0;
      ratingSeller = 0;
    } catch (error) {
      console.error('Review submission error:', error);
      showMessage(error.message || 'Failed to submit review', 'error');
    } finally {
      isLoading = false;
    }
  }

  function openReviewForm() {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      showMessage('Please log in to leave a review', 'error');
      return;
    }
    showReviewForm = true;
  }

  function closeReviewForm() {
    showReviewForm = false;
    ratingProduct = 0;
    ratingSeller = 0;
  }
</script>

<div class="mt-8 border-t border-gray-200 pt-8">
  <!-- Header -->
  <div class="flex items-center justify-between mb-6">
    <h3 class="text-xl font-semibold text-gray-900 flex items-center gap-2">
      <MessageCircle size={20} />
      Reviews & Ratings
    </h3>
    
    {#if !userReview}
      <button
        on:click={openReviewForm}
        class="bg-[#8C3B0E] text-white px-4 py-2 rounded-lg hover:bg-[#7A3209] transition-colors"
      >
        Leave a Review
      </button>
    {:else}
      <div class="text-sm text-green-600 font-medium">
        ✓ You've reviewed this product
      </div>
    {/if}
  </div>

  <!-- Message -->
  {#if message}
    <div class={`mb-4 p-3 rounded-lg ${
      messageType === 'success' 
        ? 'bg-green-50 text-green-700 border border-green-200' 
        : 'bg-red-50 text-red-700 border border-red-200'
    }`}>
      {message}
    </div>
  {/if}

  <!-- Review Form -->
  {#if showReviewForm}
    <div class="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
      <div class="flex justify-between items-center mb-4">
        <h4 class="text-lg font-semibold">Write Your Review</h4>
        <button
          on:click={closeReviewForm}
          class="text-gray-500 hover:text-gray-700"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2"/>
          </svg>
        </button>
      </div>
      
      <div class="space-y-4">
        <!-- Product Rating -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Product Quality
          </label>
          <div class="flex gap-1">
            {#each [1, 2, 3, 4, 5] as star}
              <button
                class={`w-8 h-8 transition-colors ${
                  star <= (hoverRatingProduct || ratingProduct) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
                on:click={() => ratingProduct = star}
                on:mouseenter={() => hoverRatingProduct = star}
                on:mouseleave={() => hoverRatingProduct = 0}
              >
                <Star size={24} />
              </button>
            {/each}
          </div>
          {#if ratingProduct > 0}
            <p class="text-sm text-gray-600 mt-1">Selected: {ratingProduct} star{ratingProduct !== 1 ? 's' : ''}</p>
          {/if}
        </div>

        <!-- Seller Rating -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Seller Service
          </label>
          <div class="flex gap-1">
            {#each [1, 2, 3, 4, 5] as star}
              <button
                class={`w-8 h-8 transition-colors ${
                  star <= (hoverRatingSeller || ratingSeller) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
                on:click={() => ratingSeller = star}
                on:mouseenter={() => hoverRatingSeller = star}
                on:mouseleave={() => hoverRatingSeller = 0}
              >
                <Star size={24} />
              </button>
            {/each}
          </div>
          {#if ratingSeller > 0}
            <p class="text-sm text-gray-600 mt-1">Selected: {ratingSeller} star{ratingSeller !== 1 ? 's' : ''}</p>
          {/if}
        </div>

        <!-- Actions -->
        <div class="flex gap-3 pt-2">
          <button
            on:click={submitReview}
            disabled={isLoading || ratingProduct === 0 || ratingSeller === 0}
            class="bg-[#8C3B0E] text-white px-6 py-2 rounded-lg hover:bg-[#7A3209] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Submitting...' : 'Submit Review'}
          </button>
          <button
            on:click={closeReviewForm}
            class="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  {/if}

  <!-- Reviews List -->
  <div class="space-y-6">
    {#if reviews.length === 0}
      <div class="text-center py-8 text-gray-500">
        <MessageCircle size={48} class="mx-auto mb-3 text-gray-300" />
        <p>No reviews yet. Be the first to review this product!</p>
      </div>
    {:else}
      {#each reviews as review}
        <div class="bg-white rounded-lg border border-gray-200 p-6">
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 bg-[#F2D5A0] rounded-full flex items-center justify-center">
                <span class="text-[#8C3B0E] font-semibold text-sm">
                  {review.buyerId?.firstName?.charAt(0) || 'U'}
                </span>
              </div>
              <div>
                <p class="font-semibold text-gray-900">
                  {review.buyerId?.firstName || 'Anonymous'} {review.buyerId?.lastName || 'User'}
                </p>
                <p class="text-sm text-gray-500">
                  {new Date(review.createdAt || Date.now()).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <!-- Ratings -->
          <div class="grid grid-cols-2 gap-4">
            <div class="text-sm">
              <span class="text-gray-600">Product:</span>
              <div class="flex items-center gap-1 mt-1">
                {#each [1, 2, 3, 4, 5] as star}
                  <Star 
                    size={16} 
                    class={star <= review.ratingProduct ? 'text-yellow-400 fill-current' : 'text-gray-300'} 
                  />
                {/each}
                <span class="ml-1 text-gray-700">({review.ratingProduct})</span>
              </div>
            </div>
            <div class="text-sm">
              <span class="text-gray-600">Seller:</span>
              <div class="flex items-center gap-1 mt-1">
                {#each [1, 2, 3, 4, 5] as star}
                  <Star 
                    size={16} 
                    class={star <= review.ratingSeller ? 'text-yellow-400 fill-current' : 'text-gray-300'} 
                  />
                {/each}
                <span class="ml-1 text-gray-700">({review.ratingSeller})</span>
              </div>
            </div>
          </div>
        </div>
      {/each}
    {/if}
  </div>
</div>