<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import logo from '$lib/assets/logo.png';
  import { onMount } from 'svelte';

  export let isOpen = false;
  export let onClose = () => {};

  // Form status
  let isLogin = true;
  let name = '';
  let email = '';
  let password = '';
  let confirmPassword = '';

  // Message status
  let message = '';
  let messageType: 'success' | 'error' | '' = '';

  // Generic function to display messages
  function showMessage(text: string, type: 'success' | 'error') {
    message = text;
    messageType = type;
    setTimeout(() => {
      message = '';
      messageType = '';
    }, 4000);
  }

  // Backend endpoint simulation
  const API_URL = 'http://localhost:3000/api/auth'; // Adjust according to the backend

  // ---- LOGIN ----
  async function handleLogin(e: Event) {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Login failed');

      showMessage('Login successful! Redirecting...', 'success');
      console.log('✅ Login response:', data);

      // Here can save a token or redirect
      // localStorage.setItem('token', data.token);

    } catch (err: any) {
      console.error('❌ Login error:', err);
      showMessage(err.message || 'Login failed', 'error');
    }
  }

  // ---- REGISTER ----
  async function handleRegister(e: Event) {
    e.preventDefault();

    if (password !== confirmPassword) {
      showMessage('Passwords do not match', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Registration failed');

      showMessage('Account created successfully! You can log in now.', 'success');
      console.log('✅ Register response:', data);

      // Reset form & switch to login
      name = email = password = confirmPassword = '';
      isLogin = true;

    } catch (err: any) {
      console.error('❌ Register error:', err);
      showMessage(err.message || 'Registration failed', 'error');
    }
  }

  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) onClose();
  }
</script>

{#if isOpen}
  <!-- Modal background -->
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 bg-gradient-to-b from-[#8C3B0E]/95 to-[#5E2608]/90 flex items-center justify-center z-[100]"
    on:click={handleBackdropClick}
    transition:fade={{ duration: 250 }}
  >
    <!-- Container -->
    <div
      class="bg-[#F9F5EF] text-[#3B1F0B] rounded-2xl shadow-2xl p-10 w-[90%] max-w-md relative flex flex-col items-center justify-center transition-all duration-500"
      style="overflow:hidden;"
      transition:scale={{ duration: 250 }}
    >
      <!-- Logo -->
      <div class="flex flex-col items-center mb-6">
        <img src={logo} alt="WasiQhatu logo" class="w-20 h-20 object-contain mb-3 drop-shadow-md" />
        <div class="w-10 h-[2px] bg-[#8C3B0E]/40 my-2"></div>
      </div>

      <!-- Status messages -->
      {#if message}
        <div
          class={`w-full text-center mb-4 p-3 rounded-lg text-sm font-medium ${
            messageType === 'success'
              ? 'bg-green-100 text-green-700 border border-green-400'
              : 'bg-red-100 text-red-700 border border-red-400'
          }`}
        >
          {message}
        </div>
      {/if}

      <!-- Content -->
      <div class="w-full flex justify-center transition-all duration-500" style="min-height: 400px;">
        {#if isLogin}
          <!-- LOGIN -->
          <div class="w-full flex flex-col items-center animate-[slideInLeft_0.4s_ease]">
            <h2 class="text-lg font-semibold text-center mb-5">Welcome back to WasiQhatu</h2>

            <form class="w-full flex flex-col gap-4" on:submit={handleLogin}>
              <div>
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="text-sm font-medium">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  bind:value={email}
                  required
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E]"
                />
              </div>
              <div>
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="text-sm font-medium flex justify-between">
                  Password
                  <a href="#" class="text-[#8C3B0E] text-xs hover:underline">Forgot password?</a>
                </label>
                <input
                  type="password"
                  placeholder="********"
                  bind:value={password}
                  required
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E]"
                />
              </div>
              <button
                type="submit"
                class="bg-[#8C3B0E] text-[#F9F5EF] py-3 rounded-lg mt-2 hover:bg-[#7A3209] transition"
              >
                Log In
              </button>
            </form>

            <div class="w-full flex items-center my-4">
              <hr class="flex-grow border-[#C9B9A4]" />
              <span class="px-2 text-sm text-[#8C3B0E]/80">or continue with</span>
              <hr class="flex-grow border-[#C9B9A4]" />
            </div>

            <div class="flex flex-col gap-3 w-full">
              <button class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" class="w-5 h-5" alt="Google" />
                Continue with Google
              </button>
              <button class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" class="w-5 h-5" alt="Facebook" />
                Continue with Facebook
              </button>
            </div>

            <p class="text-center text-sm mt-6">
              Don’t have an account?
              <button class="text-[#8C3B0E] font-semibold hover:underline" on:click={() => (isLogin = false)}>
                Register here
              </button>
            </p>
          </div>
        {:else}
          <!-- REGISTER -->
          <div class="w-full flex flex-col items-center animate-[slideInRight_0.4s_ease]">
            <h2 class="text-lg font-semibold text-center mb-5">Create your WasiQhatu account</h2>

            <form class="w-full flex flex-col gap-4" on:submit={handleRegister}>
              <div>
                <label class="text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  bind:value={name}
                  required
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E]"
                />
              </div>
              <div>
                <label class="text-sm font-medium">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  bind:value={email}
                  required
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E]"
                />
              </div>
              <div>
                <label class="text-sm font-medium">Password</label>
                <input
                  type="password"
                  placeholder="********"
                  bind:value={password}
                  required
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E]"
                />
              </div>
              <div>
                <label class="text-sm font-medium">Confirm Password</label>
                <input
                  type="password"
                  placeholder="********"
                  bind:value={confirmPassword}
                  required
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E]"
                />
              </div>
              <button
                type="submit"
                class="bg-[#8C3B0E] text-[#F9F5EF] py-3 rounded-lg mt-2 hover:bg-[#7A3209] transition"
              >
                Register
              </button>
            </form>

            <div class="w-full flex items-center my-4">
              <hr class="flex-grow border-[#C9B9A4]" />
              <span class="px-2 text-sm text-[#8C3B0E]/80">or continue with</span>
              <hr class="flex-grow border-[#C9B9A4]" />
            </div>

            <div class="flex flex-col gap-3 w-full">
              <button class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" class="w-5 h-5" alt="Google" />
                Register with Google
              </button>
              <button class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" class="w-5 h-5" alt="Facebook" />
                Register with Facebook
              </button>
            </div>

            <p class="text-center text-sm mt-6">
              Already have an account?
              <button class="text-[#8C3B0E] font-semibold hover:underline" on:click={() => (isLogin = true)}>
                Log in here
              </button>
            </p>
          </div>
        {/if}
      </div>

      <footer class="text-xs text-[#8C3B0E]/70 mt-8 text-center">
        © 2025 WasiQhatu. Handcrafted with pride in Latin America.
      </footer>
    </div>
  </div>
{/if}

<style>
  input::placeholder {
    color: #8c3b0e99;
  }

  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-40px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(40px); }
    to { opacity: 1; transform: translateX(0); }
  }
</style>
