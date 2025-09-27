// Theme Management
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Set initial theme
        this.setTheme(this.currentTheme);
        
        // Add event listener for theme toggle
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        
        // Update theme toggle icon
        const icon = this.themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }
}

// FAQ Accordion Functionality
class FAQManager {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                this.toggleFAQ(item);
            });
        });
    }

    toggleFAQ(item) {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        this.faqItems.forEach(faqItem => {
            faqItem.classList.remove('active');
        });
        
        // Open clicked item if it wasn't already active
        if (!isActive) {
            item.classList.add('active');
        }
    }
}

// Mobile Navigation
class MobileNavManager {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navActions = document.querySelector('.nav-actions');
        this.isMenuOpen = false;
        this.init();
    }

    init() {
        // Create mobile menu container
        this.createMobileMenu();
        
        // Add hamburger click event
        this.hamburger.addEventListener('click', () => {
            this.toggleMobileMenu();
        });

        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && !e.target.closest('.nav-container')) {
                this.closeMobileMenu();
            }
        });
    }

    createMobileMenu() {
        // Create mobile menu overlay
        this.mobileMenuOverlay = document.createElement('div');
        this.mobileMenuOverlay.className = 'mobile-menu-overlay';
        
        // Clone nav menu and actions for mobile
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        
        const menuContent = document.createElement('div');
        menuContent.className = 'mobile-menu-content';
        
        // Clone navigation items
        const navMenuClone = this.navMenu.cloneNode(true);
        const navActionsClone = this.navActions.cloneNode(true);
        
        menuContent.appendChild(navMenuClone);
        menuContent.appendChild(navActionsClone);
        mobileMenu.appendChild(menuContent);
        this.mobileMenuOverlay.appendChild(mobileMenu);
        
        document.body.appendChild(this.mobileMenuOverlay);
        
        // Add mobile menu styles
        this.addMobileMenuStyles();
    }

    addMobileMenuStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .mobile-menu-overlay {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                z-index: 9999;
                backdrop-filter: blur(5px);
            }
            
            .mobile-menu {
                position: absolute;
                top: 80px;
                right: 20px;
                background: var(--background-color);
                border-radius: 16px;
                box-shadow: var(--shadow-large);
                min-width: 250px;
                border: 1px solid var(--border-color);
            }
            
            .mobile-menu-content {
                padding: 20px;
            }
            
            .mobile-menu .nav-menu {
                flex-direction: column;
                gap: 0;
                margin-bottom: 20px;
            }
            
            .mobile-menu .nav-menu li {
                padding: 10px 0;
                border-bottom: 1px solid var(--border-color);
            }
            
            .mobile-menu .nav-menu li:last-child {
                border-bottom: none;
            }
            
            .mobile-menu .nav-actions {
                flex-direction: column;
                gap: 10px;
                align-items: stretch;
            }
            
            .mobile-menu .nav-btn {
                width: 100%;
                justify-content: center;
            }
            
            .mobile-menu-overlay.active {
                display: block;
            }
            
            .hamburger.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            
            .hamburger.active span:nth-child(2) {
                opacity: 0;
            }
            
            .hamburger.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        `;
        document.head.appendChild(style);
    }

    toggleMobileMenu() {
        if (this.isMenuOpen) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }

    openMobileMenu() {
        this.mobileMenuOverlay.classList.add('active');
        this.hamburger.classList.add('active');
        this.isMenuOpen = true;
        document.body.style.overflow = 'hidden';
    }

    closeMobileMenu() {
        this.mobileMenuOverlay.classList.remove('active');
        this.hamburger.classList.remove('active');
        this.isMenuOpen = false;
        document.body.style.overflow = '';
    }
}

// Smooth Scroll Functionality
class SmoothScrollManager {
    constructor() {
        this.init();
    }

    init() {
        // Add smooth scroll to all anchor links
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        anchorLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Intersection Observer for Animations
class AnimationManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        // Create intersection observer
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, this.observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.benefit-card, .pricing-card, .feature, .faq-item');
        animatedElements.forEach(element => {
            this.observer.observe(element);
        });

        // Add animation styles
        this.addAnimationStyles();
    }

    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .benefit-card,
            .pricing-card,
            .feature,
            .faq-item {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            
            .benefit-card.animate-in,
            .pricing-card.animate-in,
            .feature.animate-in,
            .faq-item.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .benefit-card.animate-in {
                transition-delay: 0.1s;
            }
            
            .pricing-card.animate-in {
                transition-delay: 0.2s;
            }
            
            .feature.animate-in {
                transition-delay: 0.3s;
            }
        `;
        document.head.appendChild(style);
    }
}

// Navbar Scroll Effect
class NavbarScrollManager {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.lastScrollTop = 0;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
    }

    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow when scrolling
        if (scrollTop > 10) {
            this.navbar.style.boxShadow = 'var(--shadow-medium)';
        } else {
            this.navbar.style.boxShadow = 'none';
        }
        
        // Hide/show navbar on scroll (optional)
        if (scrollTop > this.lastScrollTop && scrollTop > 100) {
            // Scrolling down
            this.navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            this.navbar.style.transform = 'translateY(0)';
        }
        
        this.lastScrollTop = scrollTop;
    }
}

// Button Click Effects
class ButtonEffectsManager {
    constructor() {
        this.init();
    }

    init() {
        // Add ripple effect to buttons
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline, .nav-btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRipple(e);
            });
        });
    }

    createRipple(e) {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            pointer-events: none;
        `;

        // Add ripple animation keyframes if not already added
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                .btn-primary, .btn-secondary, .btn-outline, .nav-btn {
                    position: relative;
                    overflow: hidden;
                }
            `;
            document.head.appendChild(style);
        }

        button.appendChild(ripple);

        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
}

// Form Validation (for future use)
class FormManager {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }

    init() {
        this.forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                if (!this.validateForm(form)) {
                    e.preventDefault();
                }
            });
        });
    }

    validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showError(input, 'This field is required');
                isValid = false;
            } else {
                this.clearError(input);
            }
        });

        return isValid;
    }

    showError(input, message) {
        const errorElement = input.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = message;
        } else {
            const error = document.createElement('div');
            error.className = 'error-message';
            error.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem;';
            error.textContent = message;
            input.parentElement.appendChild(error);
        }
        input.style.borderColor = '#ef4444';
    }

    clearError(input) {
        const errorElement = input.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
        input.style.borderColor = '';
    }
}

// Initialize all managers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    new ThemeManager();
    new FAQManager();
    new MobileNavManager();
    new SmoothScrollManager();
    new AnimationManager();
    new NavbarScrollManager();
    new ButtonEffectsManager();
    new FormManager();

    // Add loading animation
    document.body.classList.add('loaded');
    
    // Add global styles
    const globalStyles = document.createElement('style');
    globalStyles.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        body.loaded {
            opacity: 1;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 8px;
        }
        
        ::-webkit-scrollbar-track {
            background: var(--background-secondary);
        }
        
        ::-webkit-scrollbar-thumb {
            background: var(--primary-color);
            border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: var(--primary-dark);
        }
        
        /* Selection styles */
        ::selection {
            background: var(--primary-color);
            color: white;
        }
        
        /* Focus styles */
        button:focus,
        a:focus {
            outline: 2px solid var(--primary-color);
            outline-offset: 2px;
        }
        
        /* Smooth transitions for theme switching */
        * {
            transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
        }
    `;
    document.head.appendChild(globalStyles);
});

// Expose managers globally for potential external use
window.FinanceFlowApp = {
    ThemeManager,
    FAQManager,
    MobileNavManager,
    SmoothScrollManager,
    AnimationManager,
    NavbarScrollManager,
    ButtonEffectsManager,
    FormManager
};