<script lang="ts">
  import AndeanPattern from './AndeanPattern.svelte';
  import logo from '$lib/assets/logo.png';

  export let onSwitchToLogin: () => void;

  let name = '';
  let email = '';
  let password = '';
  let confirmPassword = '';
  let agreedToTerms = false;

  const handleSubmit = (e: Event) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (!agreedToTerms) {
      alert('Please agree to the Terms and Privacy Policy');
      return;
    }

    console.log('Register attempt:', { name, email, password });
  };
</script>

<div class="relative rounded-2xl overflow-hidden shadow-2xl w-[500px]">
  <!-- Gradient -->
  <!-- svelte-ignore element_invalid_self_closing_tag -->
  <div class="absolute inset-0 bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#8B4513]" />

  <!-- Pattern -->
  <div class="absolute inset-0 opacity-15">
    <AndeanPattern className="w-full h-full object-cover" />
  </div>

  <!-- Content -->
  <div class="relative z-10 p-8 flex flex-col items-center">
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

    <div class="bg-[#F9F5EF] rounded-xl shadow-xl p-6 w-full">
      <h2 class="font-['Cormorant_Garamond'] text-[#3B1F0B] text-center mb-4 text-lg">
        Join the WasiQhatu Community
      </h2>

      <form on:submit={handleSubmit} class="space-y-3">
        <div>
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="text-[#3B1F0B] block mb-1">Name</label>
          <input
            type="text"
            bind:value={name}
            placeholder="Your full name"
            required
            class="w-full bg-white border border-[#D4A574] rounded-lg focus:border-[#8C3B0E] h-11 px-3"
          />
        </div>

        <div>
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="text-[#3B1F0B] block mb-1">Email</label>
          <input
            type="email"
            bind:value={email}
            placeholder="your@email.com"
            required
            class="w-full bg-white border border-[#D4A574] rounded-lg focus:border-[#8C3B0E] h-11 px-3"
          />
        </div>

        <div>
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="text-[#3B1F0B] block mb-1">Password</label>
          <input
            type="password"
            bind:value={password}
            placeholder="••••••••"
            required
            class="w-full bg-white border border-[#D4A574] rounded-lg focus:border-[#8C3B0E] h-11 px-3"
          />
        </div>

        <div>
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="text-[#3B1F0B] block mb-1">Confirm Password</label>
          <input
            type="password"
            bind:value={confirmPassword}
            placeholder="••••••••"
            required
            class="w-full bg-white border border-[#D4A574] rounded-lg focus:border-[#8C3B0E] h-11 px-3"
          />
        </div>

        <div class="flex items-start gap-2">
          <input type="checkbox" bind:checked={agreedToTerms} class="mt-1 accent-[#8C3B0E]" />
          <!-- svelte-ignore a11y_label_has_associated_control -->
          <label class="text-[#3B1F0B]/80 text-sm leading-snug">
            I agree to the
            <a href="#terms" class="text-[#8C3B0E] underline hover:text-[#6B2E0E]"> Terms </a>
            and
            <a href="#privacy" class="text-[#8C3B0E] underline hover:text-[#6B2E0E]"> Privacy Policy </a>
          </label>
        </div>

        <button
          type="submit"
          class="w-full bg-[#8C3B0E] hover:bg-[#6B2E0E] text-[#F9F5EF] rounded-lg h-11 shadow-md"
        >
          Create Account
        </button>
      </form>

      <p class="text-center mt-4 text-[#3B1F0B]/70 text-sm">
        Already have an account?
        <button
          on:click={onSwitchToLogin}
          class="text-[#8C3B0E] hover:text-[#6B2E0E] underline"
        >
          Log in here
        </button>
      </p>
    </div>

    <p class="text-center mt-4 text-[#F9F5EF]/80 text-sm">
      © 2025 WasiQhatu. Handcrafted in Latin America.
    </p>
  </div>
</div>
