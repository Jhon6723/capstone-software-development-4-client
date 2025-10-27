<footer class="footer">
  <div class="footer-container">
    <!-- About Section -->
    <div class="footer-column">
      <h3>About Qatu</h3>
      <p>
        Qatu is your trusted marketplace platform connecting buyers and sellers worldwide. 
        We provide a secure, user-friendly environment for all your trading needs with 
        exceptional customer service and innovative solutions.
      </p>
    </div>

    <!-- Quick Links Section -->
    <div class="footer-column">
      <h3>Quick Links</h3>
      <ul class="footer-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#products">Products</a></li>
        <li><a href="#sellers">Sellers</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>

    <!-- Contact Info Section -->
    <div class="footer-column">
      <h3>Contact Info</h3>
      <div class="contact-info">
        <div class="contact-item">
          <i class="fas fa-envelope"></i>
          <span>support@qatu.com</span>
        </div>
        <div class="contact-item">
          <i class="fas fa-phone"></i>
          <span>+1 (555) 123-4567</span>
        </div>
        <div class="contact-item">
          <i class="fas fa-map-marker-alt"></i>
          <span>123 Business Street, City, State 12345</span>
        </div>
      </div>
    </div>

    <!-- Social Media Section -->
    <div class="footer-column">
      <h3>Follow Us</h3>
      <div class="social-media">
        <a href="https://facebook.com" aria-label="Facebook" class="social-link" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="https://twitter.com" aria-label="Twitter" class="social-link" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-twitter"></i>
        </a>
        <a href="https://instagram.com" aria-label="Instagram" class="social-link" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-instagram"></i>
        </a>
        <a href="https://linkedin.com" aria-label="LinkedIn" class="social-link" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-linkedin-in"></i>
        </a>
        <a href="https://youtube.com" aria-label="YouTube" class="social-link" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-youtube"></i>
        </a>
      </div>
    </div>
  </div>

  <!-- Copyright Section -->
  <div class="footer-bottom">
    <div class="footer-container">
      <p>&copy; 2025 Qatu. All rights reserved.</p>
    </div>
  </div>
</footer>

<style>
  /* WasiQhatu Color Variables */
  :root {
    --color-primary: #8C3B0E;    /* Terracotta */
    --color-secondary: #F9F5EF;  /* Beige */
    --color-accent: #F2D5A0;     /* Cream */
    --color-contrast: #3B1F0B;   /* Dark Brown */
  }

  .footer {
    background-color: var(--color-contrast);
    color: var(--color-secondary);
    padding: 3rem 0 1rem;
    margin-top: auto;
  }

  .footer-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  .footer .footer-container:first-child {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
  }

  .footer-column h3 {
    color: var(--color-accent);
    font-size: 1.2rem;
    margin-bottom: 1rem;
    font-weight: 600;
  }

  .footer-column p {
    line-height: 1.6;
    color: var(--color-secondary);
    margin: 0;
    opacity: 0.9;
  }

  .footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .footer-links li {
    margin-bottom: 0.5rem;
  }

  .footer-links a {
    color: var(--color-secondary);
    text-decoration: none;
    transition: color 0.3s ease;
    opacity: 0.9;
  }

  .footer-links a:hover {
    color: var(--color-primary);
    text-decoration: underline;
  }

  .contact-info {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .contact-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--color-secondary);
    opacity: 0.9;
  }

  .contact-item i {
    width: 16px;
    color: var(--color-primary);
  }

  .social-media {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background-color: var(--color-primary);
    color: var(--color-secondary);
    border-radius: 50%;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .social-link:hover {
    background-color: var(--color-accent);
    color: var(--color-contrast);
    transform: translateY(-2px);
  }

  .social-link i {
    font-size: 1.1rem;
  }

  .footer-bottom {
    border-top: 1px solid var(--color-primary);
    padding-top: 1rem;
    text-align: center;
  }

  .footer-bottom p {
    margin: 0;
    color: var(--color-secondary);
    font-size: 0.9rem;
    opacity: 0.8;
  }

  /* Mobile Responsive Design */
  @media (max-width: 768px) {
    .footer {
      padding: 2rem 0 1rem;
    }

    .footer .footer-container:first-child {
      grid-template-columns: 1fr;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .footer-column {
      text-align: center;
    }

    .contact-info {
      align-items: center;
    }

    .contact-item {
      justify-content: center;
    }

    .social-media {
      justify-content: center;
    }
  }

  /* Small Mobile Devices */
  @media (max-width: 414px) {
    .footer-container {
      padding: 0 0.5rem;
    }
    
    .footer-column h3 {
      font-size: 1.1rem;
    }
    
    .footer-column p {
      font-size: 0.9rem;
    }
    
    .social-link {
      width: 36px;
      height: 36px;
    }
  }

  /* Tablet Specific */
  @media (min-width: 768px) and (max-width: 1024px) {
    .footer .footer-container:first-child {
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
    }
  }

  /* Large Desktop */
  @media (min-width: 1440px) {
    .footer-container {
      max-width: 1400px;
    }
    
    .footer .footer-container:first-child {
      gap: 3rem;
    }
  }
</style>