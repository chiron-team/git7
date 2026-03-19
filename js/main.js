/**
 * Main JavaScript Entry Point
 * Handles initialization and main application logic
 */

import { getElement, toggleClass, getCurrentYear } from './utils.js';

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initFooter();
    initSmoothScroll();
    initButtons();
    console.log('Test Boiler initialized successfully!');
});

/**
 * Initialize navigation functionality
 */
function initNavigation() {
    const navToggle = getElement('.nav__toggle');
    const navMenu = getElement('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');
    
    if (navToggle && navMenu) {
        // Toggle mobile menu
        navToggle.addEventListener('click', () => {
            toggleClass(navMenu, 'is-active');
            const isExpanded = navMenu.classList.contains('is-active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('is-active')) {
                    toggleClass(navMenu, 'is-active');
                    navToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('is-active') &&
                !navMenu.contains(e.target) &&
                !navToggle.contains(e.target)) {
                toggleClass(navMenu, 'is-active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

/**
 * Initialize footer with dynamic year
 */
function initFooter() {
    const yearElement = getElement('#current-year');
    if (yearElement) {
        yearElement.textContent = getCurrentYear();
    }
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calculate offset for fixed header
                const headerHeight = getElement('.header')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, '', href);
                
                // Focus on target for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    });
}

/**
 * Initialize button interactions
 */
function initButtons() {
    const primaryButton = document.querySelector('.btn--primary');
    const secondaryButton = document.querySelector('.btn--secondary');
    
    if (primaryButton) {
        primaryButton.addEventListener('click', () => {
            console.log('Get Started button clicked');
            // Add your custom logic here
            alert('Welcome to Test Boiler! This is where you can add your custom functionality.');
        });
    }
    
    if (secondaryButton) {
        secondaryButton.addEventListener('click', () => {
            console.log('Learn More button clicked');
            // Scroll to features section
            const featuresSection = getElement('#features');
            if (featuresSection) {
                featuresSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

/**
 * Handle scroll events for header styling
 */
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = getElement('.header');
    const currentScroll = window.pageYOffset;
    
    if (header) {
        if (currentScroll > 100) {
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.boxShadow = 'var(--shadow-sm)';
        }
    }
    
    lastScroll = currentScroll;
});

/**
 * Handle window resize events
 */
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('Window resized');
        // Add any resize logic here
    }, 250);
});

/**
 * Handle visibility change (tab focus/blur)
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Tab is hidden');
    } else {
        console.log('Tab is visible');
    }
});

// Export for use in other modules if needed
export { initNavigation, initFooter, initSmoothScroll, initButtons };
