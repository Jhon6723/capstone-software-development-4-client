/**
 * Navigation Bar Component
 * Handles mobile menu toggle, dropdown menus, search functionality, and scroll effects
 */

class NavigationBar {
    constructor() {
        // Get DOM elements
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.searchBtn = document.getElementById('search-btn');
        this.searchContainer = document.getElementById('search-container');
        this.searchInput = document.getElementById('search-input');
        this.searchClose = document.getElementById('search-close');
        this.dropdowns = document.querySelectorAll('.dropdown');
        this.navLinks = document.querySelectorAll('.nav-link');

        // Initialize the component
        this.init();
    }

    init() {
        this.bindEvents();
        this.setActiveLink();
        this.handleScroll();
    }

    bindEvents() {
        // Mobile menu toggle
        if (this.navToggle && this.navMenu) {
            this.navToggle.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Search functionality
        if (this.searchBtn && this.searchContainer) {
            this.searchBtn.addEventListener('click', () => this.toggleSearch());
        }

        if (this.searchClose) {
            this.searchClose.addEventListener('click', () => this.closeSearch());
        }

        // Close search on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeSearch();
                this.closeMobileMenu();
            }
        });

        // Dropdown menus
        this.dropdowns.forEach(dropdown => {
            const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
            if (dropdownToggle) {
                // Handle click for mobile
                dropdownToggle.addEventListener('click', (e) => {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        this.toggleDropdown(dropdown);
                    }
                });

                // Handle hover for desktop
                dropdown.addEventListener('mouseenter', () => {
                    if (window.innerWidth > 768) {
                        this.openDropdown(dropdown);
                    }
                });

                dropdown.addEventListener('mouseleave', () => {
                    if (window.innerWidth > 768) {
                        this.closeDropdown(dropdown);
                    }
                });
            }
        });

        // Navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Handle internal links (starting with #)
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    this.handleInternalLink(href, link);
                }
            });
        });

        // Handle scroll events
        window.addEventListener('scroll', () => this.handleScroll());

        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target)) {
                this.closeMobileMenu();
                this.closeSearch();
            }
        });

        // Handle search input
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            this.searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.performSearch(e.target.value);
                }
            });
        }
    }

    // Mobile Menu Methods
    toggleMobileMenu() {
        this.navMenu.classList.toggle('active');
        this.navToggle.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (this.navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    closeMobileMenu() {
        this.navMenu.classList.remove('active');
        this.navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Search Methods
    toggleSearch() {
        if (this.searchContainer.classList.contains('active')) {
            this.closeSearch();
        } else {
            this.openSearch();
        }
    }

    openSearch() {
        this.searchContainer.classList.add('active');
        setTimeout(() => {
            this.searchInput.focus();
        }, 300);
    }

    closeSearch() {
        this.searchContainer.classList.remove('active');
        this.searchInput.value = '';
    }

    handleSearch(query) {
        // Real-time search feedback (you can customize this)
        console.log('Searching for:', query);
        
        // You can add real-time search suggestions here
        if (query.length > 2) {
            // Implement search suggestions
            this.showSearchSuggestions(query);
        }
    }

    performSearch(query) {
        if (query.trim()) {
            console.log('Performing search for:', query);
            // Implement actual search functionality here
            // For example: redirect to search results page
            // window.location.href = `/search?q=${encodeURIComponent(query)}`;
            
            // For demo purposes, just close search
            this.closeSearch();
            alert(`Searching for: ${query}`);
        }
    }

    // Dropdown Methods
    toggleDropdown(dropdown) {
        const isActive = dropdown.classList.contains('active');
        
        // Close all dropdowns first
        this.dropdowns.forEach(d => d.classList.remove('active'));
        
        // Toggle current dropdown
        if (!isActive) {
            dropdown.classList.add('active');
        }
    }

    openDropdown(dropdown) {
        dropdown.classList.add('active');
    }

    closeDropdown(dropdown) {
        dropdown.classList.remove('active');
    }

    // Navigation Methods
    handleInternalLink(href, linkElement) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            // Smooth scroll to target
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Update active link
            this.setActiveLink(linkElement);
            
            // Close mobile menu if open
            this.closeMobileMenu();
        }
    }

    setActiveLink(activeLink = null) {
        // Remove active class from all links
        this.navLinks.forEach(link => link.classList.remove('active'));

        if (activeLink) {
            // Set specific link as active
            activeLink.classList.add('active');
        } else {
            // Set active link based on current scroll position
            const sections = document.querySelectorAll('.section');
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                    const correspondingLink = document.querySelector(`a[href="#${sectionId}"]`);
                    if (correspondingLink) {
                        correspondingLink.classList.add('active');
                    }
                }
            });
        }
    }

    // Scroll Methods
    handleScroll() {
        const scrollY = window.scrollY;

        // Add scrolled class for styling
        if (scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }

        // Update active navigation link based on scroll position
        this.setActiveLink();
    }

    // Resize Methods
    handleResize() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            this.closeMobileMenu();
            // Close all dropdowns on resize
            this.dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    }

    // Public Methods for external use
    scrollToSection(sectionId) {
        const targetElement = document.getElementById(sectionId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    updateBrandName(newName) {
        const logoText = document.querySelector('.logo-text');
        if (logoText) {
            logoText.textContent = newName;
        }
    }

    addMenuItem(text, href, position = 'end') {
        const navItem = document.createElement('li');
        navItem.className = 'nav-item';
        
        const navLink = document.createElement('a');
        navLink.className = 'nav-link';
        navLink.href = href;
        navLink.textContent = text;
        
        navItem.appendChild(navLink);

        if (position === 'start') {
            this.navMenu.insertBefore(navItem, this.navMenu.firstChild);
        } else {
            this.navMenu.appendChild(navItem);
        }

        // Rebind events for new link
        navLink.addEventListener('click', (e) => {
            if (href.startsWith('#')) {
                e.preventDefault();
                this.handleInternalLink(href, navLink);
            }
        });
    }

    // Utility Methods
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add notification styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '90px',
            right: '20px',
            padding: '15px 20px',
            backgroundColor: type === 'success' ? '#10b981' : 
                           type === 'error' ? '#ef4444' : '#3b82f6',
            color: 'white',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: '1002',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease'
        });

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize the navigation bar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const navbar = new NavigationBar();
    window.NavigationBar = navbar;
});

// Additional utility functions
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NavigationBar;
}