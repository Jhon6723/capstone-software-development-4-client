/**
 * Advanced Image Carousel Component
 * Supports multiple carousel types, touch/swipe, keyboard navigation, and auto-play
 */

class ImageCarousel {
    constructor(element, options = {}) {
        // Default configuration
        this.config = {
            autoPlay: true,
            autoPlaySpeed: 4000,
            transitionDuration: 500,
            enableSwipe: true,
            enableKeyboard: true,
            pauseOnHover: true,
            infinite: true,
            showIndicators: true,
            showNavigation: true,
            showProgress: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            vertical: false,
            thumbnails: false,
            ...options
        };

        // DOM elements
        this.carousel = typeof element === 'string' ? document.querySelector(element) : element;
        if (!this.carousel) {
            console.error('Carousel element not found');
            return;
        }

        this.track = this.carousel.querySelector('.carousel-track');
        this.slides = this.carousel.querySelectorAll('.carousel-slide');
        this.prevBtn = this.carousel.querySelector('.carousel-prev, .carousel-up, .thumbnail-prev');
        this.nextBtn = this.carousel.querySelector('.carousel-next, .carousel-down, .thumbnail-next');
        this.indicators = this.carousel.querySelectorAll('.carousel-indicator');
        this.progressBar = this.carousel.querySelector('.carousel-progress-bar');

        // State management
        this.currentIndex = 0;
        this.isPlaying = this.config.autoPlay;
        this.isTransitioning = false;
        this.autoPlayTimer = null;
        this.progressTimer = null;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchEndX = 0;
        this.touchEndY = 0;

        // Initialize carousel
        this.init();
    }

    init() {
        if (this.slides.length === 0) return;

        this.setupCarousel();
        this.bindEvents();
        this.updateDisplay();
        
        if (this.isPlaying) {
            this.startAutoPlay();
        }
    }

    setupCarousel() {
        // Set initial positions
        this.slides.forEach((slide, index) => {
            slide.style.transform = this.config.vertical ? 
                `translateY(${index * 100}%)` : 
                `translateX(${index * 100}%)`;
        });

        // Set transition duration
        this.track.style.transitionDuration = `${this.config.transitionDuration}ms`;
    }

    bindEvents() {
        // Navigation buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.previousSlide());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Keyboard navigation
        if (this.config.enableKeyboard) {
            this.carousel.addEventListener('keydown', (e) => this.handleKeyboard(e));
            this.carousel.setAttribute('tabindex', '0');
        }

        // Touch/swipe events
        if (this.config.enableSwipe) {
            this.bindSwipeEvents();
        }

        // Pause on hover
        if (this.config.pauseOnHover) {
            this.carousel.addEventListener('mouseenter', () => this.pauseAutoPlay());
            this.carousel.addEventListener('mouseleave', () => this.resumeAutoPlay());
        }

        // Window resize
        window.addEventListener('resize', () => this.handleResize());

        // Visibility change (pause when tab is not active)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAutoPlay();
            } else if (this.isPlaying) {
                this.resumeAutoPlay();
            }
        });
    }

    bindSwipeEvents() {
        // Touch events
        this.carousel.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        this.carousel.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
        this.carousel.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });

        // Mouse events for desktop dragging
        this.carousel.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.carousel.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.carousel.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.carousel.addEventListener('mouseleave', (e) => this.handleMouseUp(e));
    }

    handleTouchStart(e) {
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
        this.pauseAutoPlay();
    }

    handleTouchMove(e) {
        if (!this.touchStartX || !this.touchStartY) return;

        // Prevent scrolling during horizontal swipe
        const touchX = e.touches[0].clientX;
        const touchY = e.touches[0].clientY;
        const diffX = Math.abs(touchX - this.touchStartX);
        const diffY = Math.abs(touchY - this.touchStartY);

        if ((!this.config.vertical && diffX > diffY) || (this.config.vertical && diffY > diffX)) {
            e.preventDefault();
        }
    }

    handleTouchEnd(e) {
        if (!this.touchStartX || !this.touchStartY) return;

        this.touchEndX = e.changedTouches[0].clientX;
        this.touchEndY = e.changedTouches[0].clientY;
        this.handleSwipe();
        
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchEndX = 0;
        this.touchEndY = 0;
        
        if (this.isPlaying) {
            this.resumeAutoPlay();
        }
    }

    handleMouseDown(e) {
        e.preventDefault();
        this.touchStartX = e.clientX;
        this.touchStartY = e.clientY;
        this.carousel.style.cursor = 'grabbing';
        this.pauseAutoPlay();
    }

    handleMouseMove(e) {
        if (!this.touchStartX) return;
        e.preventDefault();
    }

    handleMouseUp(e) {
        if (!this.touchStartX) return;
        
        this.touchEndX = e.clientX;
        this.touchEndY = e.clientY;
        this.handleSwipe();
        
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.carousel.style.cursor = '';
        
        if (this.isPlaying) {
            this.resumeAutoPlay();
        }
    }

    handleSwipe() {
        const deltaX = this.touchEndX - this.touchStartX;
        const deltaY = this.touchEndY - this.touchStartY;
        const minSwipeDistance = 50;

        if (this.config.vertical) {
            if (Math.abs(deltaY) > minSwipeDistance) {
                if (deltaY > 0) {
                    this.previousSlide();
                } else {
                    this.nextSlide();
                }
            }
        } else {
            if (Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX > 0) {
                    this.previousSlide();
                } else {
                    this.nextSlide();
                }
            }
        }
    }

    handleKeyboard(e) {
        switch (e.key) {
            case 'ArrowLeft':
                if (!this.config.vertical) {
                    e.preventDefault();
                    this.previousSlide();
                }
                break;
            case 'ArrowRight':
                if (!this.config.vertical) {
                    e.preventDefault();
                    this.nextSlide();
                }
                break;
            case 'ArrowUp':
                if (this.config.vertical) {
                    e.preventDefault();
                    this.previousSlide();
                }
                break;
            case 'ArrowDown':
                if (this.config.vertical) {
                    e.preventDefault();
                    this.nextSlide();
                }
                break;
            case ' ':
                e.preventDefault();
                this.toggleAutoPlay();
                break;
            case 'Escape':
                this.exitFullscreen();
                break;
        }
    }

    previousSlide() {
        if (this.isTransitioning) return;
        
        const newIndex = this.currentIndex === 0 ? 
            (this.config.infinite ? this.slides.length - 1 : 0) : 
            this.currentIndex - 1;
        
        if (newIndex !== this.currentIndex) {
            this.goToSlide(newIndex);
        }
    }

    nextSlide() {
        if (this.isTransitioning) return;
        
        const newIndex = this.currentIndex === this.slides.length - 1 ? 
            (this.config.infinite ? 0 : this.slides.length - 1) : 
            this.currentIndex + 1;
        
        if (newIndex !== this.currentIndex) {
            this.goToSlide(newIndex);
        }
    }

    goToSlide(index) {
        if (this.isTransitioning || index === this.currentIndex) return;
        
        this.isTransitioning = true;
        this.currentIndex = index;
        this.updateDisplay();
        
        setTimeout(() => {
            this.isTransitioning = false;
        }, this.config.transitionDuration);
    }

    updateDisplay() {
        // Update slides
        this.slides.forEach((slide, index) => {
            slide.classList.toggle('current-slide', index === this.currentIndex);
            
            const offset = (index - this.currentIndex) * 100;
            slide.style.transform = this.config.vertical ? 
                `translateY(${offset}%)` : 
                `translateX(${offset}%)`;
        });

        // Update indicators
        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('current-indicator', index === this.currentIndex);
        });

        // Update ARIA attributes
        this.updateAccessibility();
        
        // Trigger custom event
        this.carousel.dispatchEvent(new CustomEvent('slideChange', {
            detail: { currentIndex: this.currentIndex }
        }));
    }

    updateAccessibility() {
        this.slides.forEach((slide, index) => {
            const isActive = index === this.currentIndex;
            slide.setAttribute('aria-hidden', !isActive);
            slide.setAttribute('tabindex', isActive ? '0' : '-1');
        });
    }

    startAutoPlay() {
        if (!this.isPlaying || this.slides.length <= 1) return;
        
        this.autoPlayTimer = setInterval(() => {
            this.nextSlide();
        }, this.config.autoPlaySpeed);
        
        this.startProgressBar();
    }

    stopAutoPlay() {
        if (this.autoPlayTimer) {
            clearInterval(this.autoPlayTimer);
            this.autoPlayTimer = null;
        }
        this.stopProgressBar();
    }

    pauseAutoPlay() {
        this.stopAutoPlay();
    }

    resumeAutoPlay() {
        if (this.isPlaying) {
            this.startAutoPlay();
        }
    }

    toggleAutoPlay() {
        this.isPlaying = !this.isPlaying;
        
        if (this.isPlaying) {
            this.startAutoPlay();
        } else {
            this.stopAutoPlay();
        }
        
        // Update play/pause button
        this.updatePlayPauseButton();
        
        return this.isPlaying;
    }

    startProgressBar() {
        if (!this.progressBar) return;
        
        let progress = 0;
        const increment = 100 / (this.config.autoPlaySpeed / 100);
        
        this.progressTimer = setInterval(() => {
            progress += increment;
            this.progressBar.style.width = `${Math.min(progress, 100)}%`;
            
            if (progress >= 100) {
                progress = 0;
            }
        }, 100);
    }

    stopProgressBar() {
        if (this.progressTimer) {
            clearInterval(this.progressTimer);
            this.progressTimer = null;
        }
        
        if (this.progressBar) {
            this.progressBar.style.width = '0%';
        }
    }

    updatePlayPauseButton() {
        const playPauseBtn = document.getElementById('play-pause-btn');
        if (!playPauseBtn) return;
        
        const playIcon = playPauseBtn.querySelector('.play-icon');
        const pauseIcon = playPauseBtn.querySelector('.pause-icon');
        
        if (this.isPlaying) {
            playIcon.classList.add('hidden');
            pauseIcon.classList.remove('hidden');
        } else {
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
        }
    }

    handleResize() {
        // Recalculate positions on resize
        this.updateDisplay();
    }

    toggleFullscreen() {
        const container = this.carousel.closest('.carousel-container');
        if (!container) return;
        
        container.classList.toggle('fullscreen');
        
        if (container.classList.contains('fullscreen')) {
            this.enterFullscreen();
        } else {
            this.exitFullscreen();
        }
    }

    enterFullscreen() {
        document.body.style.overflow = 'hidden';
    }

    exitFullscreen() {
        const container = this.carousel.closest('.carousel-container');
        if (container) {
            container.classList.remove('fullscreen');
        }
        document.body.style.overflow = '';
    }

    // Public API methods
    destroy() {
        this.stopAutoPlay();
        // Remove event listeners
        window.removeEventListener('resize', this.handleResize);
        document.removeEventListener('visibilitychange', this.pauseAutoPlay);
    }

    updateSettings(newSettings) {
        Object.assign(this.config, newSettings);
        
        if (this.isPlaying) {
            this.stopAutoPlay();
            this.startAutoPlay();
        }
    }

    getCurrentSlide() {
        return this.currentIndex;
    }

    getTotalSlides() {
        return this.slides.length;
    }
}

// Thumbnail Carousel Class
class ThumbnailCarousel {
    constructor(element) {
        this.carousel = typeof element === 'string' ? document.querySelector(element) : element;
        this.mainImage = this.carousel.querySelector('.main-display-image');
        this.imageInfo = this.carousel.querySelector('.image-info');
        this.thumbnails = this.carousel.querySelectorAll('.thumbnail');
        this.currentIndex = 0;
        
        // Sample data (in real app, this would come from props/API)
        this.images = [
            {
                src: 'https://picsum.photos/600/400?random=10',
                title: 'Mountain Landscape',
                description: 'Breathtaking mountain views in golden hour light'
            },
            {
                src: 'https://picsum.photos/600/400?random=11',
                title: 'Ocean Waves',
                description: 'Powerful waves crashing against rocky shores'
            },
            {
                src: 'https://picsum.photos/600/400?random=12',
                title: 'Forest Path',
                description: 'A mysterious trail through ancient woodlands'
            },
            {
                src: 'https://picsum.photos/600/400?random=13',
                title: 'City Lights',
                description: 'Urban skyline illuminated at twilight'
            },
            {
                src: 'https://picsum.photos/600/400?random=14',
                title: 'Desert Sunset',
                description: 'Golden sand dunes under painted skies'
            },
            {
                src: 'https://picsum.photos/600/400?random=15',
                title: 'Lake Reflection',
                description: 'Perfect mirror reflection on calm waters'
            }
        ];
        
        this.init();
    }
    
    init() {
        this.updateMainDisplay();
        this.bindEvents();
    }
    
    bindEvents() {
        this.thumbnails.forEach((thumbnail, index) => {
            thumbnail.addEventListener('click', () => this.selectThumbnail(index));
            thumbnail.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.selectThumbnail(index);
                }
            });
        });
    }
    
    selectThumbnail(index) {
        if (index === this.currentIndex) return;
        
        this.currentIndex = index;
        this.updateMainDisplay();
        this.updateThumbnails();
    }
    
    updateMainDisplay() {
        const currentImage = this.images[this.currentIndex];
        
        this.mainImage.style.opacity = '0';
        
        setTimeout(() => {
            this.mainImage.src = currentImage.src;
            this.mainImage.alt = currentImage.title;
            
            if (this.imageInfo) {
                this.imageInfo.querySelector('h3').textContent = currentImage.title;
                this.imageInfo.querySelector('p').textContent = currentImage.description;
            }
            
            this.mainImage.style.opacity = '1';
        }, 150);
    }
    
    updateThumbnails() {
        this.thumbnails.forEach((thumbnail, index) => {
            thumbnail.classList.toggle('active-thumbnail', index === this.currentIndex);
        });
    }
}

// Multi-slide Carousel Class
class MultiSlideCarousel extends ImageCarousel {
    constructor(element, options = {}) {
        const multiOptions = {
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            autoPlay: false,
            ...options
        };
        
        super(element, multiOptions);
    }
    
    updateDisplay() {
        const slideWidth = 100 / this.config.slidesToShow;
        const offset = -(this.currentIndex * slideWidth);
        
        this.track.style.transform = `translateX(${offset}%)`;
        
        // Update slide visibility
        this.slides.forEach((slide, index) => {
            const isVisible = index >= this.currentIndex && 
                            index < this.currentIndex + this.config.slidesToShow;
            slide.style.opacity = isVisible ? '1' : '0.7';
        });
    }
}

// Carousel Manager
class CarouselManager {
    constructor() {
        this.carousels = new Map();
        this.init();
    }
    
    init() {
        this.initializeCarousels();
        this.bindGlobalEvents();
    }
    
    initializeCarousels() {
        // Main carousel
        const mainCarousel = document.getElementById('main-carousel');
        if (mainCarousel) {
            this.carousels.set('main', new ImageCarousel(mainCarousel, {
                autoPlay: true,
                autoPlaySpeed: 4000,
                enableSwipe: true,
                enableKeyboard: true
            }));
        }
        
        // Thumbnail carousel
        const thumbnailCarousel = document.getElementById('thumbnail-carousel');
        if (thumbnailCarousel) {
            this.carousels.set('thumbnail', new ThumbnailCarousel(thumbnailCarousel));
        }
        
        // Vertical carousel
        const verticalCarousel = document.getElementById('vertical-carousel');
        if (verticalCarousel) {
            this.carousels.set('vertical', new ImageCarousel(verticalCarousel, {
                vertical: true,
                autoPlay: true,
                autoPlaySpeed: 3000
            }));
        }
        
        // Multi-slide carousel
        const multiCarousel = document.getElementById('multi-carousel');
        if (multiCarousel) {
            this.carousels.set('multi', new MultiSlideCarousel(multiCarousel, {
                slidesToShow: 3,
                autoPlay: true,
                autoPlaySpeed: 5000
            }));
        }
    }
    
    bindGlobalEvents() {
        // Play/Pause button
        const playPauseBtn = document.getElementById('play-pause-btn');
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => {
                const mainCarousel = this.carousels.get('main');
                if (mainCarousel) {
                    mainCarousel.toggleAutoPlay();
                }
            });
        }
        
        // Fullscreen button
        const fullscreenBtn = document.getElementById('fullscreen-btn');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => {
                const mainCarousel = this.carousels.get('main');
                if (mainCarousel) {
                    mainCarousel.toggleFullscreen();
                }
            });
        }
        
        // Settings controls
        this.bindSettingsControls();
    }
    
    bindSettingsControls() {
        const speedSlider = document.getElementById('autoplay-speed');
        const speedValue = document.getElementById('speed-value');
        
        if (speedSlider && speedValue) {
            speedSlider.addEventListener('input', (e) => {
                const speed = parseInt(e.target.value);
                speedValue.textContent = `${speed}ms`;
                
                this.carousels.forEach(carousel => {
                    if (carousel.updateSettings) {
                        carousel.updateSettings({ autoPlaySpeed: speed });
                    }
                });
            });
        }
        
        const durationSlider = document.getElementById('transition-duration');
        const durationValue = document.getElementById('duration-value');
        
        if (durationSlider && durationValue) {
            durationSlider.addEventListener('input', (e) => {
                const duration = parseInt(e.target.value);
                durationValue.textContent = `${duration}ms`;
                
                this.carousels.forEach(carousel => {
                    if (carousel.updateSettings) {
                        carousel.updateSettings({ transitionDuration: duration });
                    }
                });
            });
        }
        
        // Checkbox settings
        const settingCheckboxes = {
            'enable-swipe': 'enableSwipe',
            'enable-keyboard': 'enableKeyboard',
            'pause-on-hover': 'pauseOnHover'
        };
        
        Object.entries(settingCheckboxes).forEach(([id, setting]) => {
            const checkbox = document.getElementById(id);
            if (checkbox) {
                checkbox.addEventListener('change', (e) => {
                    this.carousels.forEach(carousel => {
                        if (carousel.updateSettings) {
                            carousel.updateSettings({ [setting]: e.target.checked });
                        }
                    });
                });
            }
        });
    }
    
    getCarousel(id) {
        return this.carousels.get(id);
    }
    
    destroyAll() {
        this.carousels.forEach(carousel => {
            if (carousel.destroy) {
                carousel.destroy();
            }
        });
        this.carousels.clear();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.carouselManager = new CarouselManager();
    
    console.log('Image Carousel system initialized successfully!');
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ImageCarousel, ThumbnailCarousel, MultiSlideCarousel, CarouselManager };
}