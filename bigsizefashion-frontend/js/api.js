/**
 * API Configuration & HTTP Client
 * Base URL: http://api.bigsizefashion.local/api
 */

const API_BASE_URL = 'http://api.bigsizefashion.local/api';
const AUTH_TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_info';

/**
 * HTTP Client - Wrapper cho fetch API
 */
class ApiClient {
    /**
     * GET Request
     */
    static async get(endpoint) {
        return this._request(endpoint, 'GET');
    }

    /**
     * POST Request
     */
    static async post(endpoint, data) {
        return this._request(endpoint, 'POST', data);
    }

    /**
     * PUT Request
     */
    static async put(endpoint, data) {
        return this._request(endpoint, 'PUT', data);
    }

    /**
     * DELETE Request
     */
    static async delete(endpoint) {
        return this._request(endpoint, 'DELETE');
    }

    /**
     * Internal request handler
     */
    static async _request(endpoint, method = 'GET', data = null) {
        const url = `${API_BASE_URL}${endpoint}`;
        
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        // Thêm JWT token nếu có
        const token = this.getToken();
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        // Thêm body cho POST/PUT requests
        if (data) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(url, options);
            const responseData = await response.json();

            if (!response.ok) {
                throw new Error(responseData.message || `HTTP Error: ${response.status}`);
            }

            return responseData;
        } catch (error) {
            console.error(`API Error [${method} ${url}]:`, error);
            throw error;
        }
    }

    /**
     * Lấy token từ localStorage
     */
    static getToken() {
        return localStorage.getItem(AUTH_TOKEN_KEY);
    }

    /**
     * Lưu token vào localStorage
     */
    static setToken(token) {
        if (token) {
            localStorage.setItem(AUTH_TOKEN_KEY, token);
        }
    }

    /**
     * Xóa token
     */
    static clearToken() {
        localStorage.removeItem(AUTH_TOKEN_KEY);
    }

    /**
     * Lưu thông tin user
     */
    static setUser(user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    }

    /**
     * Lấy thông tin user
     */
    static getUser() {
        const user = localStorage.getItem(USER_KEY);
        return user ? JSON.parse(user) : null;
    }

    /**
     * Xóa thông tin user
     */
    static clearUser() {
        localStorage.removeItem(USER_KEY);
    }

    /**
     * Logout: xóa token và user info
     */
    static logout() {
        this.clearToken();
        this.clearUser();
    }
}

/**
 * Auth API Endpoints
 */
const authApi = {
    /**
     * POST /api/auth/login
     * Body: { userName, password }
     * Response: { code, message, data: { token } }
     */
    login: async (userName, password) => {
        const response = await ApiClient.post('/auth/login', {
            userName,
            password
        });
        
        if (response.data && response.data.token) {
            ApiClient.setToken(response.data.token);
        }
        
        return response;
    },

    /**
     * POST /api/auth/register
     * Body: { fullName, email, phone, password }
     * Response: { code, message, data: null }
     */
    register: async (fullName, email, phone, password) => {
        const response = await ApiClient.post('/auth/register', {
            fullName,
            email,
            phone,
            password
        });
        
        return response;
    },

    /**
     * Logout
     */
    logout: () => {
        ApiClient.logout();
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated: () => {
        return !!ApiClient.getToken();
    },

    /**
     * Get current user
     */
    getCurrentUser: () => {
        return ApiClient.getUser();
    }
};

/**
 * Product API Endpoints (placeholder)
 */
const productApi = {
    /**
     * GET /api/products
     */
    getAll: async () => {
        return ApiClient.get('/products');
    },

    /**
     * GET /api/products/:id
     */
    getById: async (id) => {
        return ApiClient.get(`/products/${id}`);
    }
};

// Export untuk sử dụng
window.ApiClient = ApiClient;
window.authApi = authApi;
window.productApi = productApi;
