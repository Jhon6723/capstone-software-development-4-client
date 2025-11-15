<script lang="ts">
  import { Facebook, Instagram, Twitter, Youtube, Linkedin } from "lucide-svelte";
  
  // Receive user props
  export let user = null;
  export let userRole = null;
  
  // Reactive variable to display the admin link
  $: isAdmin = userRole === 'admin';
</script>

<footer class="bg-[#3B1F0B] text-[#F9F5EF] py-16 px-8">
  <div class="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
    <!-- About -->
    <div>
      <h3 class="text-[#F2D5A0] text-xl font-semibold mb-4 font-['Cormorant_Garamond']">
        About WasiQhatu
      </h3>
      <p class="text-[#F9F5EF]/80 leading-relaxed font-['Lora']">
        WasiQhatu connects you with authentic Latin American artisans. Each piece
        tells a story of culture, tradition, and craftsmanship passed down through generations.
      </p>
    </div>

    <!-- Quick Links -->
    <div>
      <h3 class="text-[#F2D5A0] text-xl font-semibold mb-4 font-['Cormorant_Garamond']">
        Quick Links
      </h3>
      <ul class="space-y-2 font-['Lora']">
        <li><a href="/" class="hover:text-[#F2D5A0] transition-colors">Home</a></li>
        <li><a href="/about" class="hover:text-[#F2D5A0] transition-colors">About Us</a></li>
        <li><a href="/products" class="hover:text-[#F2D5A0] transition-colors">Products</a></li>
        <li><a href="/contact" class="hover:text-[#F2D5A0] transition-colors">Contact</a></li>
        
        <!-- Admin Link (only visible to admins) -->
        {#if isAdmin}
          <li>
            <a href="/admin" class="hover:text-[#F2D5A0] transition-colors text-[#F2D5A0] font-semibold">
              Admin Panel
            </a>
          </li>
        {/if}
      </ul>
    </div>

    <!-- Contact -->
    <div>
      <h3 class="text-[#F2D5A0] text-xl font-semibold mb-4 font-['Cormorant_Garamond']">
        Contact
      </h3>
      <ul class="space-y-3 text-[#F9F5EF]/80 font-['Lora']">
        <li>📍 Latin America</li>
        <li>📧 info@wasiqhatu.com</li>
        <li>📞 +00 000 000 0000</li>
      </ul>
    </div>

    <!-- Social -->
    <div>
      <h3 class="text-[#F2D5A0] text-xl font-semibold mb-4 font-['Cormorant_Garamond']">
        Follow Us
      </h3>
      <div class="flex gap-4">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="social-icon">
          <Facebook size="22" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="social-icon">
          <Instagram size="22" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" class="social-icon">
          <Twitter size="22" />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="social-icon">
          <Linkedin size="22" />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="social-icon">
          <Youtube size="22" />
        </a>
      </div>
    </div>
  </div>

  <div class="mt-12 border-t border-[#8C3B0E]/40 pt-6 text-center text-sm text-[#F9F5EF]/70">
    © 2025 WasiQhatu. All rights reserved.
  </div>
</footer>

<style>
  .social-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #8C3B0E;
    color: #F2D5A0;
    border-radius: 50%;
    width: 42px;
    height: 42px;
    transition: all 0.3s ease;
  }

  .social-icon:hover {
    background-color: #F2D5A0;
    color: #3B1F0B;
    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    footer {
      text-align: center;
    }

    .social-icon {
      margin: 0 auto;
    }
  }
</style>
