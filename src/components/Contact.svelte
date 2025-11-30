<script>
  import { onMount } from 'svelte';
  import { Mail, Phone, MapPin, Send, Clock } from 'lucide-svelte';
  import AndeanPattern from './AndeanPattern.svelte';

  let formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  let submitted = false;

  onMount(() => {
    window.scrollTo(0, 0);
  });

  function handleSubmit(e) {
    e.preventDefault();
    // In a real app, this would send the form data to a backend
    console.log('Form submitted:', formData);
    submitted = true;
    
    // Reset form after 3 seconds
    setTimeout(() => {
      formData = { name: '', email: '', subject: '', message: '' };
      submitted = false;
    }, 3000);
  }
</script>

<div class="min-h-screen bg-[#F9F5EF] relative overflow-hidden">
  <!-- Decorative pattern background -->
  <div class="absolute top-0 left-0 opacity-[0.03] pointer-events-none">
    <AndeanPattern />
  </div>

  <!-- Hero Section -->
  <section class="relative pt-24 pb-16 px-6 md:px-8">
    <div class="max-w-4xl mx-auto text-center">
      <!-- Decorative element -->
      <div class="flex items-center justify-center gap-3 mb-6">
        <div class="w-16 h-[2px] bg-[#D4A574]" />
        <div class="w-3 h-3 bg-[#8C3B0E] rounded-full" />
        <div class="w-16 h-[2px] bg-[#D4A574]" />
      </div>

      <h1 class="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#3B1F0B] mb-6">
        Contact Us
      </h1>
      <p class="font-['Lora'] text-xl text-[#3B1F0B]/80 leading-relaxed max-w-3xl mx-auto">
        Do you have questions or comments? We'd love to hear from you
      </p>
    </div>
  </section>

  <!-- Contact Content -->
  <section class="py-16 px-6 md:px-8">
    <div class="max-w-6xl mx-auto">
      <div class="grid md:grid-cols-2 gap-12">
        <!-- Contact Form -->
        <div class="bg-white rounded-2xl p-8 shadow-lg">
          <h2 class="font-['Cormorant_Garamond'] text-3xl text-[#3B1F0B] mb-6">
            Send Us a Message
          </h2>

          {#if submitted}
            <div class="bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0E] text-[#F9F5EF] p-6 rounded-xl text-center">
              <div class="w-16 h-16 bg-[#F2D5A0] rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={32} class="text-[#8C3B0E]" />
              </div>
              <h3 class="font-['Cormorant_Garamond'] text-2xl mb-2">Message Sent!</h3>
              <p class="font-['Lora'] text-[#F2D5A0]">
                Thank you for contacting us. We'll get back to you soon.
              </p>
            </div>
          {:else}
            <form on:submit={handleSubmit} class="space-y-6">
              <div>
                <label for="name" class="block font-['Lora'] text-[#3B1F0B] mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  bind:value={formData.name}
                  required
                  class="w-full px-4 py-3 border-2 border-[#D4A574] rounded-lg focus:border-[#8C3B0E] focus:outline-none transition-colors bg-[#F9F5EF]"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label for="email" class="block font-['Lora'] text-[#3B1F0B] mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  bind:value={formData.email}
                  required
                  class="w-full px-4 py-3 border-2 border-[#D4A574] rounded-lg focus:border-[#8C3B0E] focus:outline-none transition-colors bg-[#F9F5EF]"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label for="subject" class="block font-['Lora'] text-[#3B1F0B] mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  bind:value={formData.subject}
                  required
                  class="w-full px-4 py-3 border-2 border-[#D4A574] rounded-lg focus:border-[#8C3B0E] focus:outline-none transition-colors bg-[#F9F5EF]"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="seller">I Want to be a Seller</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Collaborations</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label for="message" class="block font-['Lora'] text-[#3B1F0B] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  bind:value={formData.message}
                  required
                  rows={6}
                  class="w-full px-4 py-3 border-2 border-[#D4A574] rounded-lg focus:border-[#8C3B0E] focus:outline-none transition-colors bg-[#F9F5EF] resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              <button
                type="submit"
                class="w-full bg-gradient-to-r from-[#8C3B0E] to-[#6B2E0E] text-[#F9F5EF] py-4 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span class="font-['Lora']">Send Message</span>
                <Send size={20} class="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          {/if}
        </div>

        <!-- Contact Information -->
        <div class="space-y-6">
          <div class="bg-gradient-to-br from-[#8C3B0E] to-[#6B2E0E] rounded-2xl p-8 text-[#F9F5EF] shadow-lg">
            <h2 class="font-['Cormorant_Garamond'] text-3xl mb-6">
              Contact Information
            </h2>
            <p class="font-['Lora'] text-[#F2D5A0] mb-8 leading-relaxed">
              We're here to help you. Don't hesitate to contact us through 
              any of these means.
            </p>

            <div class="space-y-6">
              <!-- Email -->
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-[#F2D5A0] rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail size={24} class="text-[#8C3B0E]" />
                </div>
                <div>
                  <h3 class="font-['Cormorant_Garamond'] text-xl mb-1">Email</h3>
                  <p class="font-['Lora'] text-[#F2D5A0]">contact@wasiqhatu.com</p>
                  <p class="font-['Lora'] text-[#F2D5A0]">support@wasiqhatu.com</p>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-[#F2D5A0] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone size={24} class="text-[#8C3B0E]" />
                </div>
                <div>
                  <h3 class="font-['Cormorant_Garamond'] text-xl mb-1">Phone</h3>
                  <p class="font-['Lora'] text-[#F2D5A0]">+51 984 567 890</p>
                  <p class="font-['Lora'] text-[#F2D5A0] text-sm">Mon - Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </div>

              <!-- Location -->
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-[#F2D5A0] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} class="text-[#8C3B0E]" />
                </div>
                <div>
                  <h3 class="font-['Cormorant_Garamond'] text-xl mb-1">Location</h3>
                  <p class="font-['Lora'] text-[#F2D5A0]">
                    Av. El Sol 123<br />
                    Cusco, Peru
                  </p>
                </div>
              </div>

              <!-- Hours -->
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-[#F2D5A0] rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={24} class="text-[#8C3B0E]" />
                </div>
                <div>
                  <h3 class="font-['Cormorant_Garamond'] text-xl mb-1">Schedule</h3>
                  <p class="font-['Lora'] text-[#F2D5A0]">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 2:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Additional Info Card -->
          <div class="bg-white rounded-2xl p-8 shadow-lg border-2 border-[#F2D5A0]">
            <h3 class="font-['Cormorant_Garamond'] text-2xl text-[#3B1F0B] mb-4">
              Want to be a Seller?
            </h3>
            <p class="font-['Lora'] text-[#3B1F0B]/80 mb-4 leading-relaxed">
              If you're an artisan and want to sell your products on WasiQhatu, 
              register as a seller and join our community.
            </p>
            <button class="w-full bg-[#F2D5A0] text-[#3B1F0B] py-3 rounded-lg hover:bg-[#D4A574] transition-colors">
              More Information
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Map Section (Decorative) -->
  <section class="py-16 px-6 md:px-8 bg-white/50">
    <div class="max-w-6xl mx-auto">
      <div class="bg-gradient-to-br from-[#F2D5A0] to-[#D4A574] rounded-2xl p-12 text-center">
        <div class="max-w-2xl mx-auto">
          <MapPin size={48} class="text-[#8C3B0E] mx-auto mb-4" />
          <h2 class="font-['Cormorant_Garamond'] text-3xl text-[#3B1F0B] mb-4">
            Visit Us in Cusco
          </h2>
          <p class="font-['Lora'] text-[#3B1F0B]/80 leading-relaxed">
            Our main office is located in the heart of Cusco, 
            the historic capital of the Inca Empire. Come and see our collection 
            of artisan products in person.
          </p>
        </div>
      </div>
    </div>
  </section>
</div>
