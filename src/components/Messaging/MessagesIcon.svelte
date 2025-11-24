<script>
  import { MessageCircle } from 'lucide-svelte';
  import { createEventDispatcher } from 'svelte';
  
  export let unreadCount = 0;
  
  const dispatch = createEventDispatcher();
  
  function handleClick() {
    dispatch('click');
  }
</script>

<button 
  class="relative p-2 hover:bg-[#7A3209] rounded-lg transition-colors"
  on:click={handleClick}
  aria-label="Messages"
>
  <MessageCircle size={22} />
  {#if unreadCount > 0}
    <span class="absolute -top-1 -right-1 bg-[#F2D5A0] text-[#3B1F0B] text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
      {unreadCount}
    </span>
  {/if}
</button>