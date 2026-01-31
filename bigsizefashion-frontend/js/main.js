/**
 * Big Size Fashion - Main JavaScript
 * Handles navigation, page routing, and interactive elements
 */

// =============================================
// PAGE NAVIGATION SYSTEM (SPA)
// =============================================

/**
 * Initialize the SPA navigation system
 * Handles menu clicks and page switching
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    const pageContents = document.querySelectorAll('.page-content');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Get the target page from data attribute
            const targetPage = link.getAttribute('data-page');

            // Update active state in navigation menu
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');

            // Show the target page and hide others
            pageContents.forEach(page => page.classList.remove('active'));
            const targetElement = document.getElementById(targetPage);
            if (targetElement) {
                targetElement.classList.add('active');

                // Scroll to top smoothly
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Initialize dropdown menus
    initDropdownMenus();
}

/**
 * Initialize dropdown menu functionality
 */
function initDropdownMenus() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');

    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        const menu = dropdown.querySelector('.dropdown-menu');

        if (link && menu) {
            // Prevent default link behavior for dropdown items
            link.addEventListener('click', (e) => {
                e.preventDefault();
            });
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const dropdowns = document.querySelectorAll('.nav-dropdown');
        dropdowns.forEach(dropdown => {
            const menu = dropdown.querySelector('.dropdown-menu');
            if (!dropdown.contains(e.target) && menu) {
                // Reset inline styles to let CSS handle it
                menu.style.opacity = '';
                menu.style.visibility = '';
            }
        });
    });

    // Handle dropdown item clicks
    const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const categoryName = link.textContent;
            console.log(`Category selected: ${categoryName}`);
            // You can add navigation logic here if needed
        });
    });
}

// =============================================
// PRODUCT INTERACTIONS
// =============================================

/**
 * Handle favorite button clicks
 * Toggle heart icon state for adding/removing from favorites
 */
function initFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');

    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Toggle filled state (filled/outline heart)
            const svg = btn.querySelector('svg');
            const isFilled = svg.getAttribute('fill') === 'currentColor';

            if (isFilled) {
                svg.setAttribute('fill', 'none');
            } else {
                svg.setAttribute('fill', 'currentColor');
            }

            // Add visual feedback
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 150);

            // Show notification (optional)
            const productName = btn.closest('.product-card').querySelector('.product-name')?.textContent 
                              || btn.closest('.product-card').querySelector('.product-brand')?.textContent 
                              || 'Product';
            const action = isFilled ? 'removed from' : 'added to';
            console.log(`${productName} ${action} favorites!`);
        });
    });
}

// =============================================
// BUTTON INTERACTIONS
// =============================================

/**
 * Initialize button click handlers
 */
function initButtons() {
    // Hero buttons
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            console.log(`Button clicked: ${btn.textContent}`);
            // Add your custom action here
        });
    });

    // Shop links in category cards
    const shopLinks = document.querySelectorAll('.shop-link');
    shopLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Shop Now clicked');
            // Navigate to products page
            const navLink = document.querySelector('[data-page="products"]');
            navLink.click();
        });
    });

    // View More link
    const viewMoreLink = document.querySelector('.view-more a');
    if (viewMoreLink) {
        viewMoreLink.addEventListener('click', (e) => {
            e.preventDefault();
            const navLink = document.querySelector('[data-page="products"]');
            navLink.click();
        });
    }
}

// =============================================
// HEADER INTERACTIONS
// =============================================

/**
 * Initialize header icon button handlers
 */
function initHeaderIcons() {
    const iconButtons = document.querySelectorAll('.header-icons .icon-btn');
    const accountBtn = document.getElementById('account-btn');

    iconButtons.forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            const title = btn.getAttribute('title');
            
            // Handle Account button separately
            if (title === 'Account') {
                openAuthModal();
                return;
            }

            const actions = {
                'Search': 'Opening search...',
                'Messages': 'Opening messages...',
                'Cart': 'Opening shopping cart...'
            };

            console.log(actions[title] || 'Button clicked');

            // Add visual feedback
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 100);
        });
    });
}

/**
 * Initialize Auth Modal
 */
function initAuthModal() {
    const modal = document.getElementById('auth-modal');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    
    // Form containers
    const loginFormContainer = document.getElementById('login-form-container');
    const registerFormContainer = document.getElementById('register-form-container');
    
    // Toggle buttons
    const toRegisterBtn = document.getElementById('to-register-btn');
    const toLoginBtn = document.getElementById('to-login-btn');
    
    // Forms
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    // Password toggles
    const loginTogglePassword = document.querySelector('.login-toggle-password');
    const loginPasswordInput = document.querySelector('.login-password-input');
    const registerTogglePassword = document.querySelector('.register-toggle-password');
    const registerPasswordInput = document.querySelector('.register-password-input');
    
    // Other elements
    const forgotPassword = document.querySelector('.forgot-password');

    // Close modal on X button
    modalClose.addEventListener('click', closeAuthModal);

    // Close modal on overlay click
    modalOverlay.addEventListener('click', closeAuthModal);

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeAuthModal();
        }
    });

    // Toggle to Register Form
    if (toRegisterBtn) {
        toRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginFormContainer.classList.remove('active');
            registerFormContainer.classList.add('active');
            modalTitle.textContent = 'REGISTER';
        });
    }

    // Toggle to Login Form
    if (toLoginBtn) {
        toLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            registerFormContainer.classList.remove('active');
            loginFormContainer.classList.add('active');
            modalTitle.textContent = 'LOGIN';
        });
    }

    // Toggle login password visibility
    if (loginTogglePassword && loginPasswordInput) {
        loginTogglePassword.addEventListener('click', (e) => {
            e.preventDefault();
            togglePasswordVisibility(loginPasswordInput, loginTogglePassword);
        });
    }

    // Toggle register password visibility
    if (registerTogglePassword && registerPasswordInput) {
        registerTogglePassword.addEventListener('click', (e) => {
            e.preventDefault();
            togglePasswordVisibility(registerPasswordInput, registerTogglePassword);
        });
    }

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = loginForm.querySelector('input[type="email"]').value;
            const password = loginPasswordInput.value;
            const rememberMe = loginForm.querySelector('input[type="checkbox"]').checked;

            if (!email || !password) {
                alert('Please enter your email and password');
                return;
            }

            console.log('Login form submitted:', { email, rememberMe });
            alert(`Welcome back! Logged in successfully with ${email}`);
            closeAuthModal();
            loginForm.reset();
        });
    }

    // Handle register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = registerForm.querySelector('input[type="text"]').value;
            const email = registerForm.querySelector('input[type="email"]').value;
            const password = registerPasswordInput.value;
            const recaptcha = registerForm.querySelector('input[type="checkbox"]').checked;

            if (!username || !email || !password) {
                alert('Please fill in all fields');
                return;
            }

            if (!recaptcha) {
                alert('Please verify that you are not a robot');
                return;
            }

            console.log('Register form submitted:', { username, email });
            alert(`Welcome ${username}! Registration successful.`);
            closeAuthModal();
            registerForm.reset();
        });
    }

    // Handle forgot password
    if (forgotPassword) {
        forgotPassword.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Forgot password clicked');
            alert('Password reset link sent to your email');
        });
    }
}

/**
 * Toggle password visibility
 * @param {HTMLElement} passwordInput - Password input element
 * @param {HTMLElement} toggleBtn - Toggle button element
 */
function togglePasswordVisibility(passwordInput, toggleBtn) {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    // Update icon
    const svg = toggleBtn.querySelector('svg');
    if (type === 'text') {
        svg.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
    } else {
        svg.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
    }
}

/**
 * Open Auth Modal
 */
function openAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close Auth Modal
 */
function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// =============================================
// FOOTER INTERACTIONS
// =============================================

/**
 * Initialize footer link handlers
 */
function initFooterLinks() {
    // Footer social media links
    const socialLinks = document.querySelectorAll('.social-icons a');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = link.getAttribute('title');
            console.log(`Opening ${platform}...`);
        });
    });

    // Footer navigation links
    const footerNavLinks = document.querySelectorAll('.footer-section a');
    footerNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Check if it's a navigation link that should change pages
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                // You can add navigation logic here if needed
            }
        });
    });

    // Newsletter form
    const newsletterBtn = document.querySelector('.newsletter-btn');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const emailInput = document.querySelector('.newsletter-input');
            const email = emailInput.value.trim();

            if (email && isValidEmail(email)) {
                console.log(`Newsletter signup: ${email}`);
                alert(`Thank you for subscribing with ${email}!`);
                emailInput.value = '';
            } else if (email) {
                alert('Please enter a valid email address');
            } else {
                alert('Please enter your email address');
            }
        });
    }
}

// =============================================
// UTILITY FUNCTIONS
// =============================================

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Add scroll effect to header (optional)
 * Makes header more subtle when user scrolls
 */
function initScrollEffect() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// =============================================
// INITIALIZATION
// =============================================

/**
 * Initialize all interactive elements when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Big Size Fashion - Initializing application...');

    // Initialize all interactive features
    initNavigation();
    initFavoriteButtons();
    initButtons();
    initHeaderIcons();
    initAuthModal();
    initFooterLinks();
    initScrollEffect();

    console.log('Application initialized successfully!');
});

// =============================================
// PRODUCT DATA (for future backend integration)
// =============================================

/**
 * Sample product data structure for future API integration
 * Format ready for connecting to backend
 */
const productsData = {
    featured: [
        {
            id: 1,
            name: 'Striped T-shirt',
            brand: 'Madison Fashion',
            price: 120,
            image: 'assets/image/product-1.jpg',
            rating: 4,
            isFeatured: true
        },
        {
            id: 2,
            name: 'Teal T-shirt',
            brand: 'Madison Fashion',
            price: 120,
            image: 'assets/image/product-2.jpg',
            rating: 4,
            isFeatured: true
        }
    ],
    latest: [
        {
            id: 3,
            name: 'Cut-Out Midi Dress',
            originalPrice: 163,
            salePrice: 289,
            image: 'assets/image/product-3.jpg',
            isOnSale: true
        },
        {
            id: 4,
            name: 'Cut-Out Midi Dress',
            originalPrice: 163,
            salePrice: 289,
            image: 'assets/image/product-4.jpg',
            isOnSale: true
        }
    ]
};

// =============================================
// EVENT LOGGING (for analytics - optional)
// =============================================

/**
 * Log user interactions for analytics purposes
 * This would connect to your analytics service
 */
function logEvent(eventName, eventData = {}) {
    const timestamp = new Date().toISOString();
    const eventLog = {
        event: eventName,
        timestamp: timestamp,
        data: eventData,
        userAgent: navigator.userAgent
    };

    // Log to console in development
    if (process.env.NODE_ENV !== 'production') {
        console.log('📊 Analytics Event:', eventLog);
    }

    // Future: Send to analytics service
    // fetch('/api/analytics', { method: 'POST', body: JSON.stringify(eventLog) });
}

// Track page views
document.addEventListener('DOMContentLoaded', () => {
    logEvent('page_view', { page: 'homepage' });
});
