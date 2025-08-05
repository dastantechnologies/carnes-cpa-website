// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initMobileMenu();
    initScrollTracking();
    initContactForm();
    initSmoothScrolling();
    initAnimations();
});

// Navigation Functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navlogo = document.getElementById('nav-logo');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Add scroll event listener for navbar background
    // Use navbar height as the scroll threshold for style changes
    let navbarHeight = navbar.offsetHeight || 0;
    const navMenu = document.getElementById('nav-menu');
    const navLinksArr = Array.from(document.querySelectorAll('.nav-link'));

    function setNavbarHeroStyle() {
        navbar.style.background = 'linear-gradient(135deg, var(--soft-black) 0%, var(--charcoal-gray) 50%, var(--gray-800) 100%)';
        navbar.style.backgroundColor = '';
        navbar.style.backdropFilter = 'none';
        navlogo.src = 'assest/carnes-logo-darkBG.png';
        navLinksArr.forEach(link => {
            link.style.color = 'var(--ivory-white)';
            link.onmouseover = function() { this.style.color = 'var(--flame-bronze)'; };
            link.onmouseout = function() { this.style.color = 'var(--ivory-white)'; };
        });

        // Style the mobile menu icon (hamburger/close) for hero (dark) background
        const navToggle = document.getElementById('nav-toggle');
        if (navToggle) {
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.style.color = 'var(--ivory-white)';
                icon.onmouseover = function() { this.style.color = 'var(--flame-bronze)'; };
                icon.onmouseout = function() { this.style.color = 'var(--ivory-white)'; };
            }
        }
    }

    function setNavbarScrolledStyle() {
        navbar.style.background = '';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navlogo.src = 'assest/carnes-logo.png';
        navLinksArr.forEach(link => {
            link.style.color = 'var(--slate-gray)';
            link.onmouseover = function() { this.style.color = 'var(--burnt-copper)'; };
            link.onmouseout = function() { this.style.color = 'var(--slate-gray)'; };
        });

        // Style the mobile menu icon (hamburger/close) for scrolled (light) background
        const navToggle = document.getElementById('nav-toggle');
        if (navToggle) {
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.style.color = 'var(--slate-gray)';
                icon.onmouseover = function() { this.style.color = 'var(--burnt-copper)'; };
                icon.onmouseout = function() { this.style.color = 'var(--slate-gray)'; };
            }
        }
    }

    window.addEventListener('resize', function() {
        navbarHeight = navbar.offsetHeight || 0;
    });

    // Initial style on load
    if (window.scrollY <= navbarHeight) {
        setNavbarHeroStyle();
    } else {
        setNavbarScrolledStyle();
    }

    window.addEventListener('scroll', function() {
        if (window.scrollY <= navbarHeight) {
            setNavbarHeroStyle();
        } else {
            setNavbarScrolledStyle();
        }
    });
    
    
    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const section = this.getAttribute('data-section');
            if (section === 'home') {
                e.preventDefault();
                // Scroll to top smoothly
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                e.preventDefault();
                scrollToSection(section);
            }
        });
    });
}

// Mobile Menu Functionality
function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMobile = document.getElementById('nav-mobile');
    const navLinksMobile = document.querySelectorAll('.nav-link-mobile');

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMobile.classList.toggle('active');

        // Toggle icon
        const icon = this.querySelector('i');
        if (navMobile.classList.contains('active')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    // Add click-to-scroll functionality and close mobile menu when clicking on a link
    navLinksMobile.forEach(link => {
        link.addEventListener('click', function(e) {
            navMobile.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.className = 'fas fa-bars';

            // Click-to-scroll functionality
            const section = this.getAttribute('data-section');
            if (section === 'home') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                e.preventDefault();
                if (typeof scrollToSection === 'function') {
                    scrollToSection(section);
                }
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMobile.contains(e.target)) {
            navMobile.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.className = 'fas fa-bars';
        }
    });
}

// Scroll Tracking for Active Navigation
function initScrollTracking() {
    // Map nav link data-section to one or more section IDs in DOM
    const sectionMap = {
        'home': ['hero', 'stats'],
        'services': ['service', 'why-choose-us', 'process'],
        'about': ['about'],
        'testimonials': ['testimonials'],
        'contact': ['final-cta', 'contact']
    };
    const navLinks = document.querySelectorAll('.nav-link');

    // Flatten all unique section IDs for scroll tracking
    const allSections = Array.from(
        new Set(Object.values(sectionMap).flat())
    );

    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 100;

        // Find the current active section id
        let currentSectionId = '';
        for (const sectionId of allSections) {
            const element = document.getElementById(sectionId);
            if (element) {
                const { offsetTop, offsetHeight } = element;
                if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                    currentSectionId = sectionId;
                    break;
                }
            }
        }

        // Determine which nav link should be active
        let activeNav = '';
        if (currentSectionId) {
            for (const [nav, ids] of Object.entries(sectionMap)) {
                if (ids.includes(currentSectionId)) {
                    activeNav = nav;
                    break;
                }
            }
        }

        // Update active navigation link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === activeNav) {
                link.classList.add('active');
            }
        });
    });
}

// Smooth Scrolling Functionality
function initSmoothScrolling() {
    // Global scrollToSection function
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    };
    
    // Add smooth scrolling to all internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Contact Form Functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successModal = document.getElementById('successModal');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Validate form
            if (validateForm(data)) {
                // Show loading state
                const submitButton = this.querySelector('button[type="submit"]');
                const originalText = submitButton.innerHTML;
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitButton.disabled = true;
                
                // Simulate form submission (replace with actual API call)
                setTimeout(() => {
                    // Reset form
                    this.reset();
                    
                    // Reset button
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                    
                    // Show success modal
                    showModal();
                }, 2000);
            }
        });
    }
}

// Form Validation
function validateForm(data) {
    const errors = [];
    
    // Required fields validation
    if (!data.firstName || data.firstName.trim() === '') {
        errors.push('First name is required');
    }
    
    if (!data.lastName || data.lastName.trim() === '') {
        errors.push('Last name is required');
    }
    
    if (!data.email || data.email.trim() === '') {
        errors.push('Email is required');
    } else if (!isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.phone || data.phone.trim() === '') {
        errors.push('Phone number is required');
    }
    
    // Display errors if any
    if (errors.length > 0) {
        showFormErrors(errors);
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show form errors
function showFormErrors(errors) {
    // Create error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-error';
    errorMessage.style.cssText = `
        background-color: #fef2f2;
        border: 1px solid #fecaca;
        color: #dc2626;
        padding: 0.75rem;
        border-radius: 0.375rem;
        margin-bottom: 1rem;
        font-size: 0.875rem;
    `;
    
    errorMessage.innerHTML = `
        <strong>Please fix the following errors:</strong>
        <ul style="margin: 0.5rem 0 0 1.5rem;">
            ${errors.map(error => `<li>${error}</li>`).join('')}
        </ul>
    `;
    
    // Insert error message at the top of the form
    const form = document.getElementById('contactForm');
    form.insertBefore(errorMessage, form.firstChild);
    
    // Remove error message after 5 seconds
    setTimeout(() => {
        if (errorMessage.parentNode) {
            errorMessage.parentNode.removeChild(errorMessage);
        }
    }, 5000);
}

// Modal Functionality
function showModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (modal && e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Animation Functionality
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .feature-item, .process-item');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Utility Functions

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimize scroll events
const optimizedScrollTracking = throttle(function() {
    // Scroll tracking logic here
}, 100);

// Add optimized scroll listener
window.addEventListener('scroll', optimizedScrollTracking);

// Phone number formatting
function formatPhoneNumber(input) {
    const value = input.value.replace(/\D/g, '');
    const formattedValue = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    input.value = formattedValue;
}

// Add phone formatting to phone input
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function() {
        formatPhoneNumber(this);
    });
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();

// Analytics tracking (example)
function trackEvent(eventName, eventData = {}) {
    // Replace with your analytics service
    console.log('Event tracked:', eventName, eventData);
    
    // Example: Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
}

// Track form submissions
document.addEventListener('submit', function(e) {
    if (e.target.id === 'contactForm') {
        trackEvent('form_submit', {
            form_name: 'contact_form',
            page: 'home'
        });
    }
});

// Track phone clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="tel:"]')) {
        trackEvent('phone_click', {
            phone_number: e.target.href.replace('tel:', ''),
            page: 'home'
        });
    }
});

// Track navigation clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('.nav-link, .nav-link-mobile')) {
        const section = e.target.getAttribute('data-section');
        trackEvent('navigation_click', {
            section: section,
            page: 'home'
        });
    }
});

// Performance monitoring
function measurePageLoadTime() {
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page load time:', loadTime + 'ms');
        
        // Track page load performance
        trackEvent('page_load', {
            load_time: loadTime,
            page: 'home'
        });
    });
}

measurePageLoadTime();

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    
    // Track errors
    trackEvent('javascript_error', {
        message: e.message,
        filename: e.filename,
        lineno: e.lineno,
        colno: e.colno
    });
});

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Accessibility improvements
function initAccessibility() {
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Tab navigation for custom elements
        if (e.key === 'Tab') {
            const focusableElements = document.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
    
    // Add ARIA labels and roles
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
        navToggle.setAttribute('aria-label', 'Toggle navigation menu');
        navToggle.setAttribute('aria-expanded', 'false');
    }
    
    // Update ARIA expanded state for mobile menu
    const navMobile = document.getElementById('nav-mobile');
    if (navMobile) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const isExpanded = navMobile.classList.contains('active');
                    navToggle.setAttribute('aria-expanded', isExpanded.toString());
                }
            });
        });
        
        observer.observe(navMobile, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
}

// Initialize accessibility features
initAccessibility();

// Print stylesheet for better printing
function addPrintStyles() {
    const printStyle = document.createElement('style');
    printStyle.setAttribute('media', 'print');
    printStyle.textContent = `
        @media print {
            .navbar, .floating-cta, .modal { display: none !important; }
            body { font-size: 12pt; line-height: 1.4; }
            .hero, .final-cta { background: white !important; color: black !important; }
            .btn-primary, .btn-secondary { border: 1px solid black !important; background: white !important; color: black !important; }
            .service-card, .testimonial-card { box-shadow: none !important; border: 1px solid #ccc !important; }
        }
    `;
    document.head.appendChild(printStyle);
}

addPrintStyles(); 