<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { signInWithPopup } from 'firebase/auth';
  import { auth, googleProvider, facebookProvider, resetPassword } from '$lib/firebase';
  import logo from '$lib/assets/logo.png';
  import { onMount } from 'svelte';

  export let isOpen = false;
  export let onClose = () => {};

  // Form status
  let isLogin = true;
  let isLoading = false;
  let name = '';
  let lastName = '';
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

  // Backend endpoint
  const API_URL = 'http://localhost:3000/api/auth';

  // ---- VALIDATION ----
  function validateRegistration(): string | null {
    if (!name.trim()) return 'First name is required';
    if (!lastName.trim()) return 'Last name is required';
    if (name.trim().length < 2) return 'First name must be at least 2 characters';
    if (lastName.trim().length < 2) return 'Last name must be at least 2 characters';
    if (!email.trim()) return 'Email is required';
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    if (password !== confirmPassword) return 'Passwords do not match';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    
    return null;
  }

  function validateLogin(): string | null {
    if (!email.trim()) return 'Email is required';
    if (!password) return 'Password is required';
    return null;
  }

  // ---- LOGIN ----
  async function handleLogin(e: Event) {
    e.preventDefault();

    const validationError = validateLogin();
    if (validationError) {
      showMessage(validationError, 'error');
      return;
    }

    isLoading = true;

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Login failed');

      showMessage('Login successful! Welcome back.', 'success');
      console.log('✅ Login response:', data);

      // Store token and user data
      if (data.data?.token) {
        localStorage.setItem('jwt_token', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data.user));
      }

      // Close modal after success
      setTimeout(() => {
        onClose();
      }, 1500);

    } catch (err: any) {
      console.error('❌ Login error:', err);
      showMessage(err.message || 'Login failed. Please check your credentials.', 'error');
    } finally {
      isLoading = false;
    }
  }

  // ---- REGISTER ----
  async function handleRegister(e: Event) {
    e.preventDefault();

    const validationError = validateRegistration();
    if (validationError) {
      showMessage(validationError, 'error');
      return;
    }

    isLoading = true;

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          firstName: name.trim(),  
          lastName: lastName.trim(), 
          email: email.trim(), 
          password 
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Registration failed');

      showMessage('Account created successfully! You can log in now.', 'success');
      console.log('✅ Register response:', data);

      // Reset form & switch to login
      name = lastName = email = password = confirmPassword = '';
      setTimeout(() => {
        isLogin = true;
      }, 2000);

    } catch (err: any) {
      console.error('❌ Register error:', err);
      showMessage(err.message || 'Registration failed. Please try again.', 'error');
    } finally {
      isLoading = false;
    }
  }

    // ---- FACEBOOK AUTHENTICATION ----
  async function handleFacebookAuth() {
    isLoading = true;

    try {
      // Sign in with Facebook
      const result = await signInWithPopup(auth, facebookProvider);
      const user = result.user;

      console.log('Facebook user:', user);

      // Get Firebase token
      const firebaseToken = await user.getIdToken();

      // Send to your backend
      const response = await fetch(`${API_URL}/firebase-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firebaseToken }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Facebook authentication failed');

      showMessage(
        isLogin 
          ? 'Facebook login successful! Welcome back.' 
          : 'Facebook registration successful! Welcome to WasiQhatu.', 
        'success'
      );

      console.log('✅ Facebook auth response:', data);

      // Store token and user data
      if (data.data?.token) {
        localStorage.setItem('jwt_token', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data.user));
      }

      // Close modal after success
      setTimeout(() => {
        onClose();
      }, 1500);

    } catch (err: any) {
      console.error('❌ Facebook auth error:', err);
      
      if (err.code === 'auth/popup-closed-by-user') {
        showMessage('Facebook sign-in was cancelled.', 'error');
      } else if (err.code === 'auth/popup-blocked') {
        showMessage('Popup blocked. Please allow popups and try again.', 'error');
      } else if (err.code === 'auth/account-exists-with-different-credential') {
        showMessage('An account already exists with the same email. Try signing in with a different method.', 'error');
      } else {
        showMessage(err.message || 'Facebook authentication failed.', 'error');
      }
    } finally {
      isLoading = false;
    }
  }
  // ---- GOOGLE AUTHENTICATION ----
  async function handleGoogleAuth() {
    isLoading = true;

    try {
      // Sign in with Google
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      console.log('🔍 Google user:', user);

      // Get Firebase token
      const firebaseToken = await user.getIdToken();

      // Send to your backend
      const response = await fetch(`${API_URL}/firebase-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firebaseToken }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Google authentication failed');

      showMessage(
        isLogin 
          ? 'Google login successful! Welcome back.' 
          : 'Google registration successful! Welcome to WasiQhatu.', 
        'success'
      );

      console.log('✅ Google auth response:', data);

      // Store token and user data
      if (data.data?.token) {
        localStorage.setItem('jwt_token', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data.user));
      }

      // Close modal after success
      setTimeout(() => {
        onClose();
      }, 1500);

    } catch (err: any) {
      console.error('❌ Google auth error:', err);
      
      if (err.code === 'auth/popup-closed-by-user') {
        showMessage('Google sign-in was cancelled.', 'error');
      } else if (err.code === 'auth/popup-blocked') {
        showMessage('Popup blocked. Please allow popups and try again.', 'error');
      } else {
        showMessage(err.message || 'Google authentication failed.', 'error');
      }
    } finally {
      isLoading = false;
    }
  }
  
async function forgotPassword() {
  // Validate email first
  if (!email.trim()) {
    showMessage('Please enter your email address first.', 'error');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }

  isLoading = true;
  
  try {
    await resetPassword(email.trim());
    showMessage('Password reset email sent! Please check your inbox.', 'success');
  } catch (err: any) {
    console.error('❌ Password reset error:', err);
    
    // Handle specific Firebase errors
    if (err.code === 'auth/user-not-found') {
      showMessage('No account found with this email address.', 'error');
    } else if (err.code === 'auth/invalid-email') {
      showMessage('Please enter a valid email address.', 'error');
    } else if (err.code === 'auth/too-many-requests') {
      showMessage('Too many requests. Please try again later.', 'error');
    } else {
      showMessage(err.message || 'Failed to send password reset email.', 'error');
    }
  } finally {
    isLoading = false;
  }
}
  
  // ---- FORM RESET ----
  function resetForm() {
    name = lastName = email = password = confirmPassword = '';
    message = '';
    messageType = '';
  }

  // Reset form when switching between login/register
  $: if (isLogin !== undefined) {
    resetForm();
  }

  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) onClose();
  }

  // Close modal on Escape key
  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') onClose();
  }

  onMount(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeydown);
      return () => document.removeEventListener('keydown', handleKeydown);
    }
  });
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
      <!-- Close button -->
      <button
        on:click={onClose}
        class="absolute top-4 right-4 text-[#8C3B0E] hover:text-[#7A3209] transition-colors"
        aria-label="Close modal"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>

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

      <!-- Loading overlay -->
      {#if isLoading}
        <div class="absolute inset-0 bg-[#F9F5EF]/80 flex items-center justify-center rounded-2xl">
          <div class="flex flex-col items-center">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8C3B0E]"></div>
            <p class="text-sm text-[#8C3B0E] mt-2">Please wait...</p>
          </div>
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
                <label for="login-email" class="text-sm font-medium">Email</label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="your@email.com"
                  bind:value={email}
                  required
                  disabled={isLoading}
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E] disabled:opacity-50"
                />
              </div>
              <div>
                <label for="login-password" class="text-sm font-medium flex justify-between">
                  Password
                  <button
                  type="button"
                  on:click={forgotPassword}
                  disabled={isLoading}
                  class="text-[#8C3B0E] text-xs hover:underline disabled:opacity-50 disabled:cursor-not-allowed">
                  Forgot password?
                  </button>
                </label>
                <input
                  id="login-password"
                  type="password"
                  placeholder="********"
                  bind:value={password}
                  required
                  disabled={isLoading}
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E] disabled:opacity-50"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                class="bg-[#8C3B0E] text-[#F9F5EF] py-3 rounded-lg mt-2 hover:bg-[#7A3209] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Signing in...' : 'Log In'}
              </button>
            </form>

            <div class="w-full flex items-center my-4">
              <hr class="flex-grow border-[#C9B9A4]" />
              <span class="px-2 text-sm text-[#8C3B0E]/80">or continue with</span>
              <hr class="flex-grow border-[#C9B9A4]" />
            </div>

            <div class="flex flex-col gap-3 w-full">
              <button 
                on:click={handleGoogleAuth}
                disabled={isLoading}
                class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition disabled:opacity-50"
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" class="w-5 h-5" alt="Google" />
                Continue with Google
              </button>
              <button 
                on:click={handleFacebookAuth}
                disabled={isLoading}
                class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition disabled:opacity-50"
              >
                <svg class="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Continue with Facebook
              </button>
            </div>

            <p class="text-center text-sm mt-6">
              Don't have an account?
              <button 
                class="text-[#8C3B0E] font-semibold hover:underline"
                disabled={isLoading}
                on:click={() => (isLogin = false)}
              >
                Register here
              </button>
            </p>
          </div>
        {:else}
          <!-- REGISTER -->
          <div class="w-full flex flex-col items-center animate-[slideInRight_0.4s_ease]">
            <h2 class="text-lg font-semibold text-center mb-5">Create your WasiQhatu account</h2>

            <form class="w-full flex flex-col gap-4" on:submit={handleRegister}>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label for="register-name" class="text-sm font-medium">First Name</label>
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Your first name"
                    bind:value={name}
                    required
                    disabled={isLoading}
                    class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E] disabled:opacity-50"
                  />
                </div>
                <div>
                  <label for="register-lastname" class="text-sm font-medium">Last Name</label>
                  <input
                    id="register-lastname"
                    type="text"
                    placeholder="Your last name"
                    bind:value={lastName}
                    required
                    disabled={isLoading}
                    class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E] disabled:opacity-50"
                  />
                </div>
              </div>
              <div>
                <label for="register-email" class="text-sm font-medium">Email</label>
                <input
                  id="register-email"
                  type="email"
                  placeholder="your@email.com"
                  bind:value={email}
                  required
                  disabled={isLoading}
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E] disabled:opacity-50"
                />
              </div>
              <div>
                <label for="register-password" class="text-sm font-medium">Password</label>
                <input
                  id="register-password"
                  type="password"
                  placeholder="At least 6 characters"
                  bind:value={password}
                  required
                  disabled={isLoading}
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E] disabled:opacity-50"
                />
                {#if password.length > 0 && password.length < 6}
                  <p class="text-xs text-red-600 mt-1">Password must be at least 6 characters</p>
                {/if}
              </div>
              <div>
                <label for="register-confirm-password" class="text-sm font-medium">Confirm Password</label>
                <input
                  id="register-confirm-password"
                  type="password"
                  placeholder="Repeat your password"
                  bind:value={confirmPassword}
                  required
                  disabled={isLoading}
                  class="w-full border border-[#C9B9A4] rounded-lg p-3 focus:outline-none focus:border-[#8C3B0E] disabled:opacity-50"
                />
                {#if confirmPassword.length > 0 && password !== confirmPassword}
                  <p class="text-xs text-red-600 mt-1">Passwords do not match</p>
                {/if}
              </div>
              <button
                type="submit"
                disabled={isLoading}
                class="bg-[#8C3B0E] text-[#F9F5EF] py-3 rounded-lg mt-2 hover:bg-[#7A3209] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating account...' : 'Register'}
              </button>
            </form>

            <div class="w-full flex items-center my-4">
              <hr class="flex-grow border-[#C9B9A4]" />
              <span class="px-2 text-sm text-[#8C3B0E]/80">or register with</span>
              <hr class="flex-grow border-[#C9B9A4]" />
            </div>

            <div class="flex flex-col gap-3 w-full">
              <button 
                on:click={handleGoogleAuth}
                disabled={isLoading}
                class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition disabled:opacity-50"
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" class="w-5 h-5" alt="Google" />
                Register with Google
              </button>
              <button 
                on:click={handleFacebookAuth}
                disabled={isLoading}
                class="border border-[#C9B9A4] rounded-lg py-2 flex items-center justify-center gap-2 hover:bg-[#F2E7D5] transition disabled:opacity-50"
              >
                <svg class="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Register with Facebook
              </button>
            </div>

            <p class="text-center text-sm mt-6">
              Already have an account?
              <button 
                class="text-[#8C3B0E] font-semibold hover:underline"
                disabled={isLoading}
                on:click={() => (isLogin = true)}
              >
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