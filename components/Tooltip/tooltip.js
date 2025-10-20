/**
 * Advanced Tooltip Component
 * Supports multiple positioning, themes, triggers, and accessibility features
 */

class TooltipManager {
    constructor(options = {}) {
        // Default configuration
        this.config = {
            delay: 300,
            duration: 0, // 0 means no auto-hide
            offset: 10,
            animation: 'bounce', // 'fade', 'slide', 'bounce'
            theme: 'default',
            trigger: 'hover', // 'hover', 'click', 'focus'
            position: 'top', // 'top', 'right', 'bottom', 'left', 'auto'
            allowHtml: false,
            interactive: false,
            maxWidth: 250,
            zIndex: 10000,
            ...options
        };

        // State management
        this.tooltips = new Map();
        this.activeTooltip = null;
        this.timeouts = new Map();
        this.container = null;

        // Initialize the tooltip system
        this.init();
    }

    init() {
        this.createContainer();
        this.bindEvents();
        this.setupGlobalListeners();
        this.initializeTooltips();
    }

    createContainer() {
        // Create or get existing tooltip container
        this.container = document.getElementById('tooltip-container') || 
                        document.createElement('div');
        
        if (!this.container.id) {
            this.container.id = 'tooltip-container';
            this.container.className = 'tooltip-container';
            this.container.setAttribute('role', 'tooltip');
            document.body.appendChild(this.container);
        }
    }

    initializeTooltips() {
        // Find all elements with tooltip data attributes
        const tooltipElements = document.querySelectorAll('[data-tooltip], [data-tooltip-html]');
        
        tooltipElements.forEach(element => {
            this.registerTooltip(element);
        });
    }

    registerTooltip(element, options = {}) {
        if (this.tooltips.has(element)) {
            return; // Already registered
        }

        // Get configuration from data attributes
        const elementConfig = this.getElementConfig(element);
        const tooltipConfig = { ...this.config, ...elementConfig, ...options };

        // Store tooltip configuration
        this.tooltips.set(element, {
            config: tooltipConfig,
            tooltip: null,
            isVisible: false
        });

        // Bind events for this specific tooltip
        this.bindTooltipEvents(element, tooltipConfig);
    }

    getElementConfig(element) {
        const config = {};
        
        // Get content
        config.content = element.dataset.tooltip || element.dataset.tooltipHtml || '';
        config.allowHtml = element.hasAttribute('data-tooltip-html');
        
        // Get positioning
        config.position = element.dataset.position || this.config.position;
        
        // Get trigger method
        config.trigger = element.dataset.trigger || this.config.trigger;
        
        // Get timing
        config.delay = parseInt(element.dataset.delay) || this.config.delay;
        config.duration = parseInt(element.dataset.duration) || this.config.duration;
        
        // Get theme
        config.theme = element.dataset.theme || this.config.theme;
        
        // Get animation
        config.animation = element.dataset.animation || this.config.animation;
        
        return config;
    }

    bindTooltipEvents(element, config) {
        switch (config.trigger) {
            case 'hover':
                element.addEventListener('mouseenter', () => this.showTooltip(element));
                element.addEventListener('mouseleave', () => this.hideTooltip(element));
                // Also support focus for keyboard accessibility
                element.addEventListener('focus', () => this.showTooltip(element));
                element.addEventListener('blur', () => this.hideTooltip(element));
                break;
                
            case 'click':
                element.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.toggleTooltip(element);
                });
                break;
                
            case 'focus':
                element.addEventListener('focus', () => this.showTooltip(element));
                element.addEventListener('blur', () => this.hideTooltip(element));
                break;
        }
    }

    bindEvents() {
        // Global event delegation for dynamic elements
        document.addEventListener('mouseenter', (e) => {
            const target = e.target.closest('[data-tooltip], [data-tooltip-html]');
            if (target && !this.tooltips.has(target)) {
                this.registerTooltip(target);
            }
        }, true);
    }

    setupGlobalListeners() {
        // Close tooltips on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideAllTooltips();
            }
        });

        // Close click-triggered tooltips when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('[data-tooltip], [data-tooltip-html], .tooltip')) {
                this.hideClickTooltips();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (this.activeTooltip) {
                this.positionTooltip(this.activeTooltip.element, this.activeTooltip.tooltip);
            }
        });

        // Handle scroll
        window.addEventListener('scroll', () => {
            if (this.activeTooltip) {
                this.positionTooltip(this.activeTooltip.element, this.activeTooltip.tooltip);
            }
        }, { passive: true });
    }

    showTooltip(element, force = false) {
        const tooltipData = this.tooltips.get(element);
        if (!tooltipData || (!force && tooltipData.isVisible)) {
            return;
        }

        // Clear any existing timeout
        this.clearTimeout(element);

        // Hide other tooltips if this is a click tooltip
        if (tooltipData.config.trigger === 'click') {
            this.hideClickTooltips();
        }

        // Create timeout for delay
        const timeoutId = setTimeout(() => {
            this.createAndShowTooltip(element);
        }, tooltipData.config.delay);

        this.timeouts.set(element, timeoutId);
    }

    createAndShowTooltip(element) {
        const tooltipData = this.tooltips.get(element);
        if (!tooltipData) return;

        // Create tooltip element if it doesn't exist
        if (!tooltipData.tooltip) {
            tooltipData.tooltip = this.createTooltipElement(tooltipData.config);
        }

        const tooltip = tooltipData.tooltip;
        
        // Set content
        this.setTooltipContent(tooltip, tooltipData.config.content, tooltipData.config.allowHtml);
        
        // Add to container
        this.container.appendChild(tooltip);
        
        // Position tooltip
        this.positionTooltip(element, tooltip, tooltipData.config.position);
        
        // Show tooltip with animation
        requestAnimationFrame(() => {
            tooltip.classList.add('show');
            tooltipData.isVisible = true;
            this.activeTooltip = { element, tooltip };
            
            // Set up auto-hide if duration is specified
            if (tooltipData.config.duration > 0) {
                setTimeout(() => {
                    this.hideTooltip(element);
                }, tooltipData.config.duration);
            }
        });

        // Accessibility
        element.setAttribute('aria-describedby', tooltip.id);
    }

    createTooltipElement(config) {
        const tooltip = document.createElement('div');
        tooltip.className = `tooltip ${config.animation}`;
        tooltip.id = `tooltip-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Add theme class
        if (config.theme && config.theme !== 'default') {
            tooltip.classList.add(`theme-${config.theme}`);
        }
        
        // Set max width
        tooltip.style.maxWidth = `${config.maxWidth}px`;
        tooltip.style.zIndex = config.zIndex;
        
        return tooltip;
    }

    setTooltipContent(tooltip, content, allowHtml) {
        if (allowHtml) {
            tooltip.innerHTML = content;
        } else {
            tooltip.textContent = content;
        }
    }

    positionTooltip(element, tooltip, position = 'auto') {
        const elementRect = element.getBoundingClientRect();
        const tooltipRect = tooltip.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const scrollX = window.pageXOffset;
        const scrollY = window.pageYOffset;

        let finalPosition = position;
        
        // Auto-positioning logic
        if (position === 'auto') {
            finalPosition = this.calculateBestPosition(elementRect, tooltipRect, viewportWidth, viewportHeight);
        }

        // Remove existing position classes
        tooltip.classList.remove('top', 'right', 'bottom', 'left');
        tooltip.classList.add(finalPosition);

        let left, top;

        switch (finalPosition) {
            case 'top':
                left = elementRect.left + scrollX + (elementRect.width / 2) - (tooltipRect.width / 2);
                top = elementRect.top + scrollY - tooltipRect.height - this.config.offset;
                break;
                
            case 'right':
                left = elementRect.right + scrollX + this.config.offset;
                top = elementRect.top + scrollY + (elementRect.height / 2) - (tooltipRect.height / 2);
                break;
                
            case 'bottom':
                left = elementRect.left + scrollX + (elementRect.width / 2) - (tooltipRect.width / 2);
                top = elementRect.bottom + scrollY + this.config.offset;
                break;
                
            case 'left':
                left = elementRect.left + scrollX - tooltipRect.width - this.config.offset;
                top = elementRect.top + scrollY + (elementRect.height / 2) - (tooltipRect.height / 2);
                break;
        }

        // Ensure tooltip stays within viewport bounds
        left = Math.max(10, Math.min(left, viewportWidth - tooltipRect.width - 10));
        top = Math.max(10, Math.min(top, viewportHeight + scrollY - tooltipRect.height - 10));

        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
    }

    calculateBestPosition(elementRect, tooltipRect, viewportWidth, viewportHeight) {
        const positions = ['top', 'right', 'bottom', 'left'];
        const elementCenter = {
            x: elementRect.left + elementRect.width / 2,
            y: elementRect.top + elementRect.height / 2
        };

        // Calculate available space in each direction
        const spaces = {
            top: elementRect.top,
            right: viewportWidth - elementRect.right,
            bottom: viewportHeight - elementRect.bottom,
            left: elementRect.left
        };

        // Find position with most space
        let bestPosition = 'top';
        let maxSpace = 0;

        for (const position of positions) {
            if (spaces[position] > maxSpace) {
                maxSpace = spaces[position];
                bestPosition = position;
            }
        }

        // Ensure there's enough space for the tooltip
        const minSpaceNeeded = position === 'top' || position === 'bottom' 
            ? tooltipRect.height + this.config.offset + 10
            : tooltipRect.width + this.config.offset + 10;

        if (spaces[bestPosition] < minSpaceNeeded) {
            // Fallback to top if no position has enough space
            bestPosition = 'top';
        }

        return bestPosition;
    }

    hideTooltip(element) {
        const tooltipData = this.tooltips.get(element);
        if (!tooltipData || !tooltipData.isVisible) {
            return;
        }

        // Clear timeout
        this.clearTimeout(element);

        const tooltip = tooltipData.tooltip;
        if (tooltip) {
            tooltip.classList.remove('show');
            tooltipData.isVisible = false;
            
            // Remove from DOM after animation
            setTimeout(() => {
                if (tooltip.parentNode) {
                    tooltip.parentNode.removeChild(tooltip);
                }
            }, 300);
        }

        // Clear active tooltip
        if (this.activeTooltip && this.activeTooltip.element === element) {
            this.activeTooltip = null;
        }

        // Accessibility
        element.removeAttribute('aria-describedby');
    }

    toggleTooltip(element) {
        const tooltipData = this.tooltips.get(element);
        if (!tooltipData) return;

        if (tooltipData.isVisible) {
            this.hideTooltip(element);
        } else {
            this.showTooltip(element, true);
        }
    }

    hideAllTooltips() {
        this.tooltips.forEach((tooltipData, element) => {
            if (tooltipData.isVisible) {
                this.hideTooltip(element);
            }
        });
    }

    hideClickTooltips() {
        this.tooltips.forEach((tooltipData, element) => {
            if (tooltipData.isVisible && tooltipData.config.trigger === 'click') {
                this.hideTooltip(element);
            }
        });
    }

    clearTimeout(element) {
        if (this.timeouts.has(element)) {
            clearTimeout(this.timeouts.get(element));
            this.timeouts.delete(element);
        }
    }

    // Public API methods
    updateTooltip(element, content, options = {}) {
        const tooltipData = this.tooltips.get(element);
        if (!tooltipData) return;

        // Update configuration
        Object.assign(tooltipData.config, options);
        
        // Update content
        if (content !== undefined) {
            tooltipData.config.content = content;
            
            if (tooltipData.tooltip && tooltipData.isVisible) {
                this.setTooltipContent(
                    tooltipData.tooltip, 
                    content, 
                    tooltipData.config.allowHtml
                );
            }
        }
    }

    destroy(element) {
        if (element) {
            // Destroy specific tooltip
            const tooltipData = this.tooltips.get(element);
            if (tooltipData) {
                this.hideTooltip(element);
                this.tooltips.delete(element);
                this.clearTimeout(element);
            }
        } else {
            // Destroy all tooltips
            this.hideAllTooltips();
            this.tooltips.clear();
            this.timeouts.clear();
            this.activeTooltip = null;
        }
    }

    // Static method to create a simple tooltip
    static simple(element, content, position = 'top') {
        element.setAttribute('data-tooltip', content);
        element.setAttribute('data-position', position);
        
        if (window.tooltipManager) {
            window.tooltipManager.registerTooltip(element);
        }
    }
}

// Utility functions for easy tooltip creation
const Tooltip = {
    // Create a simple tooltip
    create(element, content, options = {}) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        
        if (!element) return;
        
        element.setAttribute('data-tooltip', content);
        
        Object.keys(options).forEach(key => {
            if (key === 'html' && options[key]) {
                element.setAttribute('data-tooltip-html', content);
                element.removeAttribute('data-tooltip');
            } else {
                element.setAttribute(`data-${key}`, options[key]);
            }
        });
        
        if (window.tooltipManager) {
            window.tooltipManager.registerTooltip(element);
        }
    },
    
    // Show tooltip immediately
    show(element) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        
        if (window.tooltipManager && element) {
            window.tooltipManager.showTooltip(element, true);
        }
    },
    
    // Hide tooltip
    hide(element) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        
        if (window.tooltipManager && element) {
            window.tooltipManager.hideTooltip(element);
        }
    },
    
    // Update tooltip content
    update(element, content, options = {}) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        
        if (window.tooltipManager && element) {
            window.tooltipManager.updateTooltip(element, content, options);
        }
    }
};

// Initialize tooltip manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.tooltipManager = new TooltipManager();
    
    window.Tooltip = Tooltip;
    
    console.log('Tooltip system initialized successfully!');
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TooltipManager, Tooltip };
}