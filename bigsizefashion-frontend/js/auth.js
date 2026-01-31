/**
 * Authentication Module
 * Xử lý login, register với popup HTML hiện tại
 */

class AuthModule {
    constructor() {
        this.modal = document.getElementById('auth-modal');
        this.loginForm = document.getElementById('login-form');
        this.registerForm = document.getElementById('register-form');
        this.accountBtn = document.getElementById('account-btn');
        this.modalClose = document.getElementById('modal-close');
        this.toRegisterBtn = document.getElementById('to-register-btn');
        this.toLoginBtn = document.getElementById('to-login-btn');
        
        this.init();
    }

    /**
     * Khởi tạo event listeners
     */
    init() {
        // Account button
        if (this.accountBtn) {
            this.accountBtn.addEventListener('click', () => this.openModal());
        }

        // Close modal
        if (this.modalClose) {
            this.modalClose.addEventListener('click', () => this.closeModal());
        }

        // Toggle forms
        if (this.toRegisterBtn) {
            this.toRegisterBtn.addEventListener('click', (e) => this.switchToRegister(e));
        }

        if (this.toLoginBtn) {
            this.toLoginBtn.addEventListener('click', (e) => this.switchToLogin(e));
        }

        // Form submissions
        if (this.loginForm) {
            this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        if (this.registerForm) {
            this.registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Close modal khi click backdrop
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });
        }

        // Password toggle
        this.setupPasswordToggle();

        // Kiểm tra authentication status
        this.updateAuthUI();
    }

    /**
     * Mở modal
     */
    openModal() {
        if (this.modal) {
            this.modal.style.display = 'flex';
        }
    }

    /**
     * Đóng modal
     */
    closeModal() {
        if (this.modal) {
            this.modal.style.display = 'none';
        }
    }

    /**
     * Chuyển sang form Register
     */
    switchToRegister(e) {
        e.preventDefault();
        const loginContainer = document.getElementById('login-form-container');
        const registerContainer = document.getElementById('register-form-container');
        const modalTitle = document.getElementById('modal-title');

        if (loginContainer && registerContainer) {
            loginContainer.classList.remove('active');
            registerContainer.classList.add('active');
            modalTitle.textContent = 'REGISTER';
        }
    }

    /**
     * Chuyển sang form Login
     */
    switchToLogin(e) {
        e.preventDefault();
        const loginContainer = document.getElementById('login-form-container');
        const registerContainer = document.getElementById('register-form-container');
        const modalTitle = document.getElementById('modal-title');

        if (loginContainer && registerContainer) {
            registerContainer.classList.remove('active');
            loginContainer.classList.add('active');
            modalTitle.textContent = 'LOGIN';
        }
    }

    /**
     * Handle login submission
     */
    async handleLogin(e) {
        e.preventDefault();

        const usernameInput = this.loginForm.querySelector('input[type="text"]');
        const passwordInput = this.loginForm.querySelector('input[type="password"]');
        const submitBtn = this.loginForm.querySelector('button[type="submit"]');

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!username || !password) {
            this.showError(this.loginForm, 'Username and password are required');
            return;
        }

        try {
            this.setLoading(submitBtn, true);

            // Gọi API login
            const response = await authApi.login(username, password);

            if (response.code === 'SUCCESS') {
                // Lưu user info
                AuthModule.setUserInfo({ userName: username });

                this.showSuccess('Login successful!');
                setTimeout(() => {
                    this.loginForm.reset();
                    this.closeModal();
                    this.updateAuthUI();
                }, 1500);
            } else {
                this.showError(this.loginForm, response.message || 'Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showError(this.loginForm, error.message || 'Login failed. Please try again.');
        } finally {
            this.setLoading(submitBtn, false);
        }
    }

    /**
     * Handle register submission
     */
    async handleRegister(e) {
        e.preventDefault();

        const inputs = this.registerForm.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');
        const submitBtn = this.registerForm.querySelector('button[type="submit"]');

        const fullName = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = inputs[2].value.trim();

        if (!fullName || !email || !password) {
            this.showError(this.registerForm, 'All fields are required');
            return;
        }

        // Validate email
        if (!this.validateEmail(email)) {
            this.showError(this.registerForm, 'Please enter a valid email');
            return;
        }

        try {
            this.setLoading(submitBtn, true);

            // Gọi API register - sử dụng empty phone nếu không có
            const response = await authApi.register(fullName, email, '', password);

            if (response.code === 'SUCCESS') {
                this.showSuccess('Registration successful! Please login with your account.');
                setTimeout(() => {
                    this.registerForm.reset();
                    this.switchToLogin({ preventDefault: () => {} });
                }, 1500);
            } else {
                this.showError(this.registerForm, response.message || 'Registration failed');
            }
        } catch (error) {
            console.error('Register error:', error);
            this.showError(this.registerForm, error.message || 'Registration failed. Please try again.');
        } finally {
            this.setLoading(submitBtn, false);
        }
    }

    /**
     * Setup password toggle visibility
     */
    setupPasswordToggle() {
        const toggleButtons = document.querySelectorAll('.toggle-password');

        toggleButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const wrapper = btn.closest('.password-wrapper');
                const input = wrapper.querySelector('input[type="password"], input[type="text"]');

                if (input.type === 'password') {
                    input.type = 'text';
                    btn.classList.add('active');
                } else {
                    input.type = 'password';
                    btn.classList.remove('active');
                }
            });
        });
    }

    /**
     * Update UI based on authentication status
     */
    updateAuthUI() {
        const isAuth = authApi.isAuthenticated();

        if (this.accountBtn) {
            if (isAuth) {
                const user = authApi.getCurrentUser();
                const username = user ? user.userName : 'Account';
                this.accountBtn.title = `Logged in as ${username}`;
            } else {
                this.accountBtn.title = 'Login to your account';
            }
        }
    }

    /**
     * Helper: Set loading state
     */
    setLoading(btn, isLoading) {
        if (isLoading) {
            btn.disabled = true;
            btn.dataset.originalText = btn.textContent;
            btn.textContent = 'Loading...';
        } else {
            btn.disabled = false;
            btn.textContent = btn.dataset.originalText || btn.textContent;
        }
    }

    /**
     * Helper: Show error message
     */
    showError(form, message) {
        let errorDiv = form.querySelector('.form-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'form-error';
            form.insertBefore(errorDiv, form.firstChild);
        }

        errorDiv.textContent = message;
        errorDiv.style.display = 'block';

        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 5000);
    }

    /**
     * Helper: Show success message
     */
    showSuccess(message) {
        alert(`✓ ${message}`);
    }

    /**
     * Helper: Validate email
     */
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    /**
     * Set user info to localStorage
     */
    static setUserInfo(user) {
        ApiClient.setUser(user);
    }
}

// Khởi tạo khi DOM sẵn sàng
document.addEventListener('DOMContentLoaded', () => {
    window.authModule = new AuthModule();
});
