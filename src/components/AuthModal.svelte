<script>
  import { fade, scale } from 'svelte/transition';
  import { signInWithPopup } from 'firebase/auth';
  import { auth, googleProvider, facebookProvider } from '$lib/firebase';
  import logo from '$lib/assets/logo.png';
  import { onMount } from 'svelte';
  import { createEventDispatcher } from 'svelte';

  export let isOpen = false;
  export let onClose = () => {};

  const dispatch = createEventDispatcher();

  // Form state
  let isLogin = true;
  let isLoading = false;
  let name = '';
  let lastName = '';
  let email = '';
  let password = '';
  let confirmPassword = '';
  let userRole = ''; // 'seller' or 'buyer'

  // Message state
  let message = '';
  let messageType = '';

  // Validation state
  let errors = {
    name: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userRole: ''
  };

  // Role selection modal state
  let showRoleModal = false;
  let tempRole = '';

  function showMessage(text, type) {
    message = text;
    messageType = type;
    setTimeout(() => {
      message = '';
      messageType = '';
    }, 4000);
  }

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  // ---- VALIDATION ----
  function validateField(field, value) {
    switch (field) {
      case 'name':
        if (!value.trim()) return 'First name is required';
        if (value.trim().length < 2) return 'First name must be at least 2 characters';
        return '';
      
      case 'lastName':
        if (!value.trim()) return 'Last name is required';
        if (value.trim().length < 2) return 'Last name must be at least 2 characters';
        return '';
      
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address';
        return '';
      
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 6) return 'Password must be at least 6 characters';
        return '';
      
      case 'confirmPassword':
        if (value !== password) return 'Passwords do not match';
        return '';
      
      case 'userRole':
        if (!value) return 'Please select your role';
        return '';
      
      default:
        return '';
    }
  }

  // Real-time validation
  $: if (name) errors.name = validateField('name', name);
  $: if (lastName) errors.lastName = validateField('lastName', lastName);
  $: if (email) errors.email = validateField('email', email);
  $: if (password) errors.password = validateField('password', password);
  $: if (confirmPassword) errors.confirmPassword = validateField('confirmPassword', confirmPassword);
  $: if (userRole) errors.userRole = validateField('userRole', userRole);

  function validateRegistration() {
    const validationErrors = [
      validateField('name', name),
      validateField('lastName', lastName),
      validateField('email', email),
      validateField('password', password),
      validateField('confirmPassword', confirmPassword),
      validateField('userRole', userRole)
    ].filter(error => error);

    return validationErrors.length > 0 ? validationErrors[0] : null;
  }

  function validateLogin() {
    const emailError = validateField('email', email);
    const passwordError = validateField('password', password);
    
    if (emailError) return emailError;
    if (passwordError) return passwordError;
    return null;
  }

  // ---- REGISTER ----
  async function handleRegister(e) {
    e.preventDefault();

    const validationError = validateRegistration();
    if (validationError) {
      showMessage(validationError, 'error');
      return;
    }

    isLoading = true;

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          firstName: name.trim(),  
          lastName: lastName.trim(), 
          email: email.trim(), 
          password,
          role: userRole
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Registration failed: ${response.status}`);
      }

      showMessage('Account created successfully! You can log in now.', 'success');

      // Reset form & switch to login
      resetForm();
      setTimeout(() => {
        isLogin = true;
      }, 2000);

    } catch (err) {
      console.error('❌ Register error:', err);
      if (err.message.includes('Network') || err.message.includes('Failed to fetch')) {
        showMessage('Network error. Please check your connection and try again.', 'error');
      } else {
        showMessage(err.message || 'Registration failed. Please try again.', 'error');
      }
    } finally {
      isLoading = false;
    }
  }

  // ---- LOGIN ----
  async function handleLogin(e) {
    e.preventDefault();

    const validationError = validateLogin();
    if (validationError) {
      showMessage(validationError, 'error');
      return;
    }

    isLoading = true;

    try {
      console.log('🔐 Starting login process...', { email: email.trim() });

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();
      console.log('🔐 Login API response:', { status: response.status, data });

      if (!response.ok) {
        throw new Error(data.message || `Login failed: ${response.status}`);
      }

      showMessage('Login successful! Welcome back.', 'success');

      // Store token and user data
      if (data.data?.token) {
        localStorage.setItem('jwt_token', data.data.token);
        
        // Asegurar que el rol esté incluido en el objeto user
        const userData = {
          ...data.data.user,
          role: data.data.user.role // Asegurar que viene del backend
        };
        localStorage.setItem('user', JSON.stringify(userData));
        
        // DEBUG: Verificar datos guardados
        console.log('🔐 AUTH DEBUG - User saved to localStorage:');
        console.log('Role:', data.data.user?.role);
        console.log('Full user object:', data.data.user);
        console.log('🔐 Token saved:', data.data.token ? 'YES' : 'NO');
        
        // EMITIR EVENTO para notificar al layout
        console.log('🔐 Dispatching userLoggedIn event...');
        dispatch('userLoggedIn', { user: userData });
        
        // Disparar evento global para actualizar todos los componentes
        window.dispatchEvent(new CustomEvent('userAuthChange'));
      }

      // Close modal after success - aumentar el tiempo para debugging
      console.log('🔐 Closing modal in 2 seconds...');
      setTimeout(() => {
        console.log('🔐 Closing modal now');
        onClose();
        // Forzar recarga del estado
        window.dispatchEvent(new Event('storage'));
      }, 2000);

    } catch (err) {
      console.error('❌ Login error:', err);
      if (err.message.includes('Network') || err.message.includes('Failed to fetch')) {
        showMessage('Network error. Please check your connection and try again.', 'error');
      } else {
        showMessage(err.message || 'Login failed. Please check your credentials.', 'error');
      }
    } finally {
      isLoading = false;
    }
  }

  // ---- SOCIAL AUTH ----
  async function handleSocialAuth(provider) {
    if (isLoading) return;
    
    isLoading = true;

    try {
      console.log(`🔐 Starting ${provider} authentication...`);
      
      // Usar signInWithPopup directamente
      const { signInWithPopup } = await import('firebase/auth');
      const authProvider = provider === 'google' ? googleProvider : facebookProvider;
      
      const result = await signInWithPopup(auth, authProvider);
      const user = result.user;

      console.log(`✅ ${provider} authentication successful:`, user.email);
      console.log(`🔐 Firebase user:`, user);

      // Show role selection modal
      tempRole = '';
      showRoleModal = true;

      console.log('🔐 Waiting for role selection...');

      // Wait for role selection with timeout
      const roleSelected = await new Promise((resolve) => {
        const checkRole = setInterval(() => {
          if (tempRole) {
            clearInterval(checkRole);
            resolve(true);
          }
        }, 100);
        
        // Timeout after 30 seconds
        setTimeout(() => {
          clearInterval(checkRole);
          resolve(false);
        }, 30000);
      });

      if (!roleSelected || !tempRole) {
        showMessage('Role selection cancelled or timed out.', 'error');
        return;
      }

      console.log(`🔐 Role selected: ${tempRole}`);
      console.log('🔐 Getting Firebase ID token...');

      // Get Firebase token
      const firebaseToken = await user.getIdToken();
      console.log('🔐 Firebase token obtained, length:', firebaseToken.length);

      console.log('🔐 Sending to backend...', `${API_URL}/api/auth/firebase-login`);
      
      // Send to your backend
      const response = await fetch(`${API_URL}/api/auth/firebase-login`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          firebaseToken,
          role: tempRole 
        }),
      });

      console.log('🔐 Backend response status:', response.status);
      
      const data = await response.json();
      console.log('🔐 Backend response data:', data);

      if (!response.ok) {
        throw new Error(data.message || `${provider} authentication failed: ${response.status}`);
      }

      showMessage(`${provider} authentication successful!`, 'success');

      if (data.data?.token) {
        // Store token and user data
        localStorage.setItem('jwt_token', data.data.token);
        
        const userData = {
          ...data.data.user,
          role: data.data.user.role || tempRole
        };
        localStorage.setItem('user', JSON.stringify(userData));
        
        console.log('🔐 AUTH SUCCESS - User saved to localStorage:');
        console.log('🔐 Token:', data.data.token ? 'PRESENT' : 'MISSING');
        console.log('🔐 User role:', data.data.user?.role);
        console.log('🔐 Full user:', data.data.user);
        
        // EMIT EVENT to notify layout
        console.log('🔐 Dispatching userLoggedIn event...');
        dispatch('userLoggedIn', { user: userData });
        
        // Trigger global event to update all components
        window.dispatchEvent(new CustomEvent('userAuthChange'));
        
        console.log('🔐 Auth completed successfully, closing modal in 1 second...');
        
        // Close modal after success
        setTimeout(() => {
          console.log('🔐 Closing modal now');
          onClose();
          // Force additional update
          window.dispatchEvent(new Event('storage'));
        }, 1000);

      } else {
        throw new Error('No token received from backend');
      }

    } catch (err) {
      console.error(`❌ ${provider} auth error:`, err);
      console.error('Error details:', err.message, err.code);
      
      if (err.code === 'auth/popup-blocked') {
        showMessage('Popup blocked. Please allow popups for this site.', 'error');
      } else if (err.code === 'auth/popup-closed-by-user') {
        showMessage('Sign-in cancelled by user.', 'error');
      } else if (err.code === 'auth/network-request-failed') {
        showMessage('Network error. Please check your connection.', 'error');
      } else if (err.message.includes('Network') || err.message.includes('Failed to fetch')) {
        showMessage('Cannot connect to server. Please try again later.', 'error');
      } else if (err.message.includes('No token received')) {
        showMessage('Authentication failed: No response from server.', 'error');
      } else {
        showMessage(err.message || `${provider} authentication failed.`, 'error');
      }
    } finally {
      isLoading = false;
      showRoleModal = false;
      tempRole = '';
    }
  }

  // ---- ROLE SELECTION ----
  function selectRole(role) {
    tempRole = role;
    showRoleModal = false;
  }

  function closeRoleModal() {
    showRoleModal = false;
    tempRole = '';
  }

  // ---- PASSWORD RESET ----
  async function handleForgotPassword() {
    const emailError = validateField('email', email);
    if (emailError) {
      showMessage('Please enter a valid email address', 'error');
      return;
    }

    isLoading = true;
    
    try {
      await sendPasswordResetEmail(auth, email.trim());
      showMessage('Password reset email sent! Please check your inbox.', 'success');
    } catch (err) {
      console.error('❌ Password reset error:', err);
      
      if (err.code === 'auth/user-not-found') {
        showMessage('No account found with this email address.', 'error');
      } else if (err.code === 'auth/invalid-email') {
        showMessage('Please enter a valid email address.', 'error');
      } else if (err.code === 'auth/too-many-requests') {
        showMessage('Too many requests. Please try again later.', 'error');
      } else if (err.message.includes('Network')) {
        showMessage('Network error. Please check your connection and try again.', 'error');
      } else {
        showMessage(err.message || 'Failed to send password reset email.', 'error');
      }
    } finally {
      isLoading = false;
    }
  }
  
  // ---- FORM MANAGEMENT ----
  function resetForm() {
    name = '';
    lastName = '';
    email = '';
    password = '';
    confirmPassword = '';
    userRole = '';
    message = '';
    messageType = '';
    errors = {
      name: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      userRole: ''
    };
    showRoleModal = false;
    tempRole = '';
  }

  function switchMode() {
    resetForm();
    isLogin = !isLogin;
  }

  // Reset form when modal closes
  $: if (!isOpen) {
    resetForm();
    isLogin = true;
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose();
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      if (showRoleModal) {
        closeRoleModal();
      } else {
        onClose();
      }
    }
  }

  onMount(() => {
    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  });
</script>

{#if isOpen}
  <div
    class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
    on:click={handleBackdropClick} 
    transition:fade={{ duration: 250 }}
    role="dialog" 
    aria-modal="true"
  >
    <div
      class="bg-white rounded-2xl shadow-2xl w-full max-w-md relative max-h-[90vh] overflow-y-auto"
      transition:scale={{ duration: 250 }}
    >
      <!-- Close button -->
      <button
        on:click={onClose}
        class="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors z-10"
        aria-label="Close modal"
        disabled={isLoading}
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>

      <div class="p-8">
        <!-- Logo -->
        <div class="flex flex-col items-center mb-6">
          <img src={logo} alt="WasiQhatu logo" class="w-16 h-16 object-contain mb-3" />
          <h1 class="text-2xl font-serif text-[#8C3B0E]">WasiQhatu</h1>
        </div>

        <!-- Status messages -->
        {#if message}
          <div
            class={`w-full text-center mb-4 p-3 rounded-lg text-sm font-medium ${
              messageType === 'success'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {message}
          </div>
        {/if}

        <!-- Loading overlay -->
        {#if isLoading}
          <div class="absolute inset-0 bg-white/80 flex items-center justify-center rounded-2xl z-20">
            <div class="flex flex-col items-center">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[#8C3B0E]"></div>
              <p class="text-sm text-[#8C3B0E] mt-2">Please wait...</p>
            </div>
          </div>
        {/if}

        <!-- Content -->
        <div class="w-full">
          {#if isLogin}
            <!-- LOGIN FORM -->
            <form on:submit={handleLogin} class="space-y-4">
              <h2 class="text-xl font-semibold text-center text-gray-800 mb-2">Welcome back</h2>
              
              <div>
                <label for="login-email" class="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  bind:value={email}
                  placeholder="your@email.com"
                  required
                  disabled={isLoading}
                  class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent disabled:opacity-50 transition-colors"
                  class:border-red-300={errors.email}
                  class:bg-red-50={errors.email}
                />
                {#if errors.email}
                  <p class="text-red-600 text-xs mt-1">{errors.email}</p>
                {/if}
              </div>

              <div>
                <div class="flex justify-between mb-1">
                  <label for="login-password" class="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <button
                    type="button"
                    on:click={handleForgotPassword}
                    disabled={isLoading}
                    class="text-sm text-[#8C3B0E] hover:underline disabled:opacity-50"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  id="login-password"
                  type="password"
                  bind:value={password}
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                  class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent disabled:opacity-50 transition-colors"
                  class:border-red-300={errors.password}
                  class:bg-red-50={errors.password}
                />
                {#if errors.password}
                  <p class="text-red-600 text-xs mt-1">{errors.password}</p>
                {/if}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                class="w-full bg-[#8C3B0E] text-white py-3 rounded-lg hover:bg-[#7A3209] disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? 'Signing in...' : 'Log In'}
              </button>
            </form>

            <div class="my-6 flex items-center">
              <div class="flex-grow border-t border-gray-300"></div>
              <span class="mx-4 text-sm text-gray-500">or continue with</span>
              <div class="flex-grow border-t border-gray-300"></div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <button
                on:click={() => handleSocialAuth('google')}
                disabled={isLoading}
                class="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" 
                     class="w-5 h-5" alt="Google" />
                <span class="text-sm">Google</span>
              </button>
              
              <button
                on:click={() => handleSocialAuth('facebook')}
                disabled={isLoading}
                class="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                <svg class="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span class="text-sm">Facebook</span>
              </button>
            </div>

            <p class="text-center text-sm text-gray-600 mt-6">
              Don't have an account?{' '}
              <button
                type="button"
                on:click={switchMode}
                disabled={isLoading}
                class="text-[#8C3B0E] font-semibold hover:underline disabled:opacity-50"
              >
                Sign up
              </button>
            </p>

          {:else}
            <!-- REGISTER FORM -->
            <form on:submit={handleRegister} class="space-y-4">
              <h2 class="text-xl font-semibold text-center text-gray-800 mb-2">Create account</h2>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label for="register-firstName" class="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input
                    id="register-firstName"
                    type="text"
                    bind:value={name}
                    placeholder="First name"
                    required
                    disabled={isLoading}
                    class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent disabled:opacity-50 transition-colors"
                    class:border-red-300={errors.name}
                    class:bg-red-50={errors.name}
                  />
                  {#if errors.name}
                    <p class="text-red-600 text-xs mt-1">{errors.name}</p>
                  {/if}
                </div>

                <div>
                  <label for="register-lastName" class="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input
                    id="register-lastName"
                    type="text"
                    bind:value={lastName}
                    placeholder="Last name"
                    required
                    disabled={isLoading}
                    class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent disabled:opacity-50 transition-colors"
                    class:border-red-300={errors.lastName}
                    class:bg-red-50={errors.lastName}
                  />
                  {#if errors.lastName}
                    <p class="text-red-600 text-xs mt-1">{errors.lastName}</p>
                  {/if}
                </div>
              </div>

              <div>
                <label for="register-email" class="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  id="register-email"
                  type="email"
                  bind:value={email}
                  placeholder="your@email.com"
                  required
                  disabled={isLoading}
                  class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent disabled:opacity-50 transition-colors"
                  class:border-red-300={errors.email}
                  class:bg-red-50={errors.email}
                />
                {#if errors.email}
                  <p class="text-red-600 text-xs mt-1">{errors.email}</p>
                {/if}
              </div>

              <div>
                <label for="register-password" class="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  id="register-password"
                  type="password"
                  bind:value={password}
                  placeholder="At least 6 characters"
                  required
                  disabled={isLoading}
                  class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent disabled:opacity-50 transition-colors"
                  class:border-red-300={errors.password}
                  class:bg-red-50={errors.password}
                />
                {#if errors.password}
                  <p class="text-red-600 text-xs mt-1">{errors.password}</p>
                {/if}
              </div>

              <div>
                <label for="register-confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  id="register-confirmPassword"
                  type="password"
                  bind:value={confirmPassword}
                  placeholder="Repeat your password"
                  required
                  disabled={isLoading}
                  class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8C3B0E] focus:border-transparent disabled:opacity-50 transition-colors"
                  class:border-red-300={errors.confirmPassword}
                  class:bg-red-50={errors.confirmPassword}
                />
                {#if errors.confirmPassword}
                  <p class="text-red-600 text-xs mt-1">{errors.confirmPassword}</p>
                {/if}
              </div>

              <!-- Role Selection -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  I want to:
                </label>
                <div class="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    on:click={() => userRole = 'buyer'}
                    class={`p-3 border-2 rounded-lg text-center transition-colors ${
                      userRole === 'buyer'
                        ? 'border-[#8C3B0E] bg-[#8C3B0E]/10 text-[#8C3B0E]'
                        : 'border-gray-300 hover:border-gray-400 text-gray-700'
                    }`}
                    disabled={isLoading}
                  >
                    <div class="text-sm font-medium">🛒 Shop</div>
                    <div class="text-xs text-gray-500 mt-1">As Buyer</div>
                  </button>
                  
                  <button
                    type="button"
                    on:click={() => userRole = 'seller'}
                    class={`p-3 border-2 rounded-lg text-center transition-colors ${
                      userRole === 'seller'
                        ? 'border-[#8C3B0E] bg-[#8C3B0E]/10 text-[#8C3B0E]'
                        : 'border-gray-300 hover:border-gray-400 text-gray-700'
                    }`}
                    disabled={isLoading}
                  >
                    <div class="text-sm font-medium">🏪 Sell</div>
                    <div class="text-xs text-gray-500 mt-1">As Seller</div>
                  </button>
                </div>
                {#if errors.userRole}
                  <p class="text-red-600 text-xs mt-1">{errors.userRole}</p>
                {/if}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                class="w-full bg-[#8C3B0E] text-white py-3 rounded-lg hover:bg-[#7A3209] disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isLoading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <div class="my-6 flex items-center">
              <div class="flex-grow border-t border-gray-300"></div>
              <span class="mx-4 text-sm text-gray-500">or sign up with</span>
              <div class="flex-grow border-t border-gray-300"></div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <button
                on:click={() => handleSocialAuth('google')}
                disabled={isLoading}
                class="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" 
                     class="w-5 h-5" alt="Google" />
                <span class="text-sm">Google</span>
              </button>
              
              <button
                on:click={() => handleSocialAuth('facebook')}
                disabled={isLoading}
                class="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
              >
                <svg class="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span class="text-sm">Facebook</span>
              </button>
            </div>

            <p class="text-center text-sm text-gray-600 mt-6">
              Already have an account?{' '}
              <button
                type="button"
                on:click={switchMode}
                disabled={isLoading}
                class="text-[#8C3B0E] font-semibold hover:underline disabled:opacity-50"
              >
                Log in
              </button>
            </p>
          {/if}
        </div>

        <footer class="text-center text-xs text-gray-500 mt-8 pt-4 border-t border-gray-200">
          © 2025 WasiQhatu. Handcrafted with pride in Latin America.
        </footer>
      </div>
    </div>
  </div>
{/if}

<!-- Role Selection Modal -->
{#if showRoleModal}
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-[110] p-4">
    <div class="bg-white rounded-2xl p-6 max-w-md w-full">
      <h3 class="text-xl font-semibold text-gray-800 mb-4">Choose Your Role</h3>
      <p class="text-gray-600 mb-6">How do you want to use WasiQhatu?</p>
      
      <div class="space-y-3 mb-6">
        <button
          on:click={() => selectRole('buyer')}
          class="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-[#8C3B0E] hover:bg-[#8C3B0E]/5 transition-colors text-left"
        >
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-gray-800">Buyer</h4>
              <p class="text-sm text-gray-600">I want to shop for handmade products</p>
            </div>
          </div>
        </button>
        
        <button
          on:click={() => selectRole('seller')}
          class="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-[#8C3B0E] hover:bg-[#8C3B0E]/5 transition-colors text-left"
        >
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-gray-800">Seller</h4>
              <p class="text-sm text-gray-600">I want to sell my handmade products</p>
            </div>
          </div>
        </button>
      </div>
      
      <p class="text-xs text-gray-500 text-center">
        You can change this later in your profile settings
      </p>
    </div>
  </div>
{/if}