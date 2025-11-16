<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  let requests = [];
  let loading = true;
  let error = null;
  let allUsersCount = 0;
  let pagination = {
    currentPage: 1,
    totalPages: 1,
    totalRequests: 0,
    hasNextPage: false,
    hasPrevPage: false
  };

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  onMount(async () => {
    await fetchPendingRequests();
  });

  /**
   * Fetch pending seller requests from API
   * @param {number} page - Page number for pagination
   */
  async function fetchPendingRequests(page = 1) {
    try {
      loading = true;
      error = null;

      const token = localStorage.getItem('jwt_token');
      if (!token) {
        throw new Error('Authentication required. Please log in again.');
      }

      const response = await fetch(`${API_URL}/api/admin/users`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to fetch users');
      }

      // Extract users from nested response structure
      let allUsers = data.data?.users?.data;
      
      if (!allUsers) {
        allUsers = data.data?.users || data.data || [];
      }

      // Handle different response formats
      if (Array.isArray(allUsers) && allUsers.length === 2 && Array.isArray(allUsers[1])) {
        allUsers = allUsers[1];
      }

      if (typeof allUsers === 'object' && !Array.isArray(allUsers)) {
        allUsers = Object.values(allUsers);
      }

      if (!Array.isArray(allUsers)) {
        allUsers = [];
      }

      // Filter valid user objects
      allUsers = allUsers.filter(item => 
        item && typeof item === 'object' && item.email && item._id
      );

      allUsersCount = allUsers.length;

      // Filter users with pending seller requests
      const pendingRequests = allUsers.filter(user => user.requestSeller === 'pending');

      // Apply pagination
      const limit = 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      
      requests = pendingRequests.slice(startIndex, endIndex).map(user => ({
        id: user._id,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'No name',
        email: user.email || 'No email',
        requestDate: user.requestSellerDate || user.createdAt || new Date(),
        userId: user._id
      }));

      pagination = {
        currentPage: page,
        totalPages: Math.ceil(pendingRequests.length / limit),
        totalRequests: pendingRequests.length,
        hasNextPage: endIndex < pendingRequests.length,
        hasPrevPage: page > 1
      };
      
    } catch (err) {
      error = err.message || 'Error loading seller requests. Please try again.';
    } finally {
      loading = false;
    }
  }

  /**
   * Format date for display
   * @param {Date} date - Date to format
   * @returns {string} Formatted date string
   */
  function formatDate(date) {
    if (!date) return 'No date';
    
    const dateObj = date.toDate ? date.toDate() : new Date(date);
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /**
   * Approve seller request by updating user role to seller
   * @param {string} userId - User ID to approve
   */
  async function handleApprove(userId) {

    try {
      const token = localStorage.getItem('jwt_token');
      
      const response = await fetch(`${API_URL}/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          role: 'seller'
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to approve request');
      }

      alert('Seller approved successfully!');
      await fetchPendingRequests(pagination.currentPage);
      
    } catch (err) {
      alert(err.message || 'Error approving seller. Please try again.');
    }
  }

  /**
   * Reject seller request by updating user role to user
   * @param {string} userId - User ID to reject
   */
  async function handleReject(userId) {
    
    try {
      const token = localStorage.getItem('jwt_token');
      
      const response = await fetch(`${API_URL}/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          role: 'user'
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to reject request');
      }

      alert('Seller request rejected successfully!');
      await fetchPendingRequests(pagination.currentPage);
      
    } catch (err) {
      alert(err.message || 'Error rejecting seller. Please try again.');
    }
  }

  /**
   * Load specific page of results
   * @param {number} page - Page number to load
   */
  function loadPage(page) {
    if (page >= 1 && page <= pagination.totalPages) {
      fetchPendingRequests(page);
    }
  }
</script>

<svelte:head>
  <title>Admin Panel - Pending Seller Requests</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 font-['Cormorant_Garamond']">
        Admin Panel
      </h1>
      <p class="mt-2 text-sm text-gray-600">
        Manage pending seller requests
      </p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="px-4 py-5 sm:p-6">
          <dt class="text-sm font-medium text-gray-500 truncate">
            Total Pending Requests
          </dt>
          <dd class="mt-1 text-3xl font-semibold text-gray-900">
            {pagination.totalRequests}
          </dd>
        </div>
      </div>
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="px-4 py-5 sm:p-6">
          <dt class="text-sm font-medium text-gray-500 truncate">
            Total Users
          </dt>
          <dd class="mt-1 text-3xl font-semibold text-gray-900">
            {allUsersCount}
          </dd>
        </div>
      </div>
    </div>

    <!-- Requests Table -->
    <div class="bg-white shadow overflow-hidden sm:rounded-lg">
      {#if loading}
        <div class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8C3B0E]"></div>
        </div>
      {:else if error}
        <div class="text-center py-12">
          <p class="text-red-600 mb-4">{error}</p>
          <button 
            on:click={() => fetchPendingRequests(1)} 
            class="mt-4 bg-[#8C3B0E] text-white px-4 py-2 rounded hover:bg-[#6B2E0E]"
          >
            Try Again
          </button>
        </div>
      {:else if requests.length === 0}
        <div class="text-center py-12">
          <p class="text-gray-500 text-lg">No pending seller requests</p>
          <p class="text-gray-400 mt-2">All requests have been processed or no pending requests found.</p>
        </div>
      {:else}
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Request Date
              </th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            {#each requests as request}
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm font-medium text-gray-900">{request.name}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-500">{request.email}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-gray-500">{formatDate(request.requestDate)}</div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div class="flex space-x-2">
                    <button
                      on:click={() => handleApprove(request.userId)}
                      class="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded text-xs font-medium transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      on:click={() => handleReject(request.userId)}
                      class="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded text-xs font-medium transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>

        <!-- Pagination -->
        {#if pagination.totalPages > 1}
          <div class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div class="flex-1 flex justify-between items-center">
              <button
                on:click={() => loadPage(pagination.currentPage - 1)}
                disabled={!pagination.hasPrevPage}
                class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              <div class="text-sm text-gray-700">
                Page <span class="font-medium">{pagination.currentPage}</span> of 
                <span class="font-medium"> {pagination.totalPages}</span>
              </div>

              <button
                on:click={() => loadPage(pagination.currentPage + 1)}
                disabled={!pagination.hasNextPage}
                class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        {/if}
      {/if}
    </div>
  </div>
</div>