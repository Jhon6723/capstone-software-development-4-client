<script lang="ts">
  import AndeanPattern from './AndeanPattern.svelte';
  import logo from '$lib/assets/logo.png';

  export let onSwitchToRegister: () => void;

  let email = '';
  let password = '';

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`${provider} login clicked`);
  };
</script>

<div class="relative rounded-2xl overflow-hidden shadow-2xl w-[500px]">
  <!-- Gradient background -->
  <!-- svelte-ignore element_invalid_self_closing_tag -->
  <div class="absolute inset-0 bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#8B4513]" />

  <!-- Andean pattern -->
  <div class="absolute inset-0 opacity-15">
    <AndeanPattern className="w-full h-full object-cover" />
  </div>

  <!-- Content -->
  <div class="relative z-10 p-8 flex flex-col items-center">
    <!-- Logo -->
    <div class="flex flex-col items-center mb-6">
      <img src={logo} alt="WasiQhatu Logo" class="w-16 h-16 rounded-xl shadow-lg mb-3" />
      <h1 class="font-['Cormorant_Garamond'] text-[#F9F5EF] mb-2 text-xl">WasiQhatu</h1>
      <div class="flex items-center gap-2">
        <!-- svelte-ignore element_invalid_self_closing_tag -->
        <div class="w-12 h-[2px] bg-[#F2D5A0]" />
        <!-- svelte-ignore element_invalid_self_closing_tag -->
        <div class="w-2 h-2 bg-[#F2D5A0] rounded-full" />
        <!-- svelte-ignore element_invalid_self_closing_tag -->
        <div class="w-12 h-[2px] bg-[#F2D5A0]" />
      </div>
    </div>

    <!-- Card -->
    <div class="bg-[#F9F5EF] rounded-xl shadow-xl p-6 w-full">
      <h2 class="font-['Cormorant_Garamond'] text-[#3B1F0B] text-center mb-4 text-lg">
        Welcome back to WasiQhatu
      </h2>

      <form on:submit={handleSubmit} class="space-y-4">
        <!-- Email -->
        <div>
          <label for="email" class="text-[#3B1F0B] block mb-1">Email</label>
          <input
            id="email"
            type="email"
            bind:value={email}
            placeholder="your@email.com"
            required
            class="w-full bg-white border border-[#D4A574] rounded-lg focus:border-[#8C3B0E] focus:ring-[#8C3B0E] h-11 px-3"
          />
        </div>

        <!-- Password -->
        <div>
          <div class="flex justify-between mb-1">
            <label for="password" class="text-[#3B1F0B]">Password</label>
            <a href="#forgot" class="text-sm text-[#8C3B0E] hover:text-[#6B2E0E]">Forgot?</a>
          </div>
          <input
            id="password"
            type="password"
            bind:value={password}
            placeholder="••••••••"
            required
            class="w-full bg-white border border-[#D4A574] rounded-lg focus:border-[#8C3B0E] focus:ring-[#8C3B0E] h-11 px-3"
          />
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="w-full bg-[#8C3B0E] hover:bg-[#6B2E0E] text-[#F9F5EF] rounded-lg h-11 shadow-md"
        >
          Log In
        </button>
      </form>

      <p class="text-center mt-4 text-[#3B1F0B]/70 text-sm">
        Don't have an account?
        <button
          on:click={onSwitchToRegister}
          class="text-[#8C3B0E] hover:text-[#6B2E0E] underline"
        >
          Register here
        </button>
      </p>
    </div>

    <p class="text-center mt-4 text-[#F9F5EF]/80 text-sm">
      © 2025 WasiQhatu. Handcrafted in Latin America.
    </p>
  </div>
</div>
