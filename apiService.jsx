// src/api/apiService.jsx
import axios from 'axios';

// Base URL for your Express server (running on port 5000)
const API = axios.create({ 
    baseURL: 'http://localhost:5000/api',
    timeout: 10000 // 10 second timeout
});

// Request interceptor for adding auth token
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling errors
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('authToken');
            window.location.href = '/admin';
        }
        return Promise.reject(error);
    }
);

// ===================================
// PUBLIC/CUSTOMER ENDPOINTS
// ===================================

/**
 * Fetches the master list of all available allergens.
 */
export const fetchAllergens = () => API.get('/allergens');

/**
 * Fetches the menu items with optional filtering.
 * @param {string} queryString - Query string with parameters (avoid, search, category, featured)
 */
export const fetchMenu = (queryString = '') => {
    return API.get(`/menu?${queryString}`);
};

/**
 * Fetches a single menu item by ID.
 * @param {string} id - Menu item ID
 */
export const fetchMenuItem = (id) => API.get(`/menu/${id}`);

/**
 * Fetches menu statistics.
 */
export const fetchMenuStats = () => API.get('/menu/stats/overview');

/**
 * Fetches allergen statistics.
 */
export const fetchAllergenStats = () => API.get('/allergens/stats/overview');

// ===================================
// AUTHENTICATION ENDPOINTS
// ===================================

/**
 * Register a new admin user.
 * @param {object} userData - User registration data
 */
export const register = (userData) => API.post('/auth/register', userData);

/**
 * Login user.
 * @param {object} credentials - Login credentials
 */
export const login = (credentials) => API.post('/auth/login', credentials);

/**
 * Get current user profile.
 */
export const getProfile = () => API.get('/auth/profile');

/**
 * Update user profile.
 * @param {object} profileData - Updated profile data
 */
export const updateProfile = (profileData) => API.put('/auth/profile', profileData);

/**
 * Change user password.
 * @param {object} passwordData - Password change data
 */
export const changePassword = (passwordData) => API.put('/auth/change-password', passwordData);

// ===================================
// ADMIN ENDPOINTS
// ===================================

/**
 * Fetches all menu items for admin dashboard.
 */
export const fetchAllMenuItems = () => API.get('/menu/admin/all');

/**
 * Creates a new menu item.
 * @param {object} itemData - The new menu item data
 */
export const createMenuItem = (itemData) => API.post('/menu', itemData);

/**
 * Updates an existing menu item.
 * @param {string} id - Menu item ID
 * @param {object} itemData - Updated menu item data
 */
export const updateMenuItem = (id, itemData) => API.put(`/menu/${id}`, itemData);

/**
 * Deletes a menu item.
 * @param {string} id - Menu item ID
 */
export const deleteMenuItem = (id) => API.delete(`/menu/${id}`);

/**
 * Creates a new allergen tag.
 * @param {object} allergenData - The new allergen data
 */
export const createAllergen = (allergenData) => API.post('/allergens', allergenData);

/**
 * Updates an existing allergen.
 * @param {string} id - Allergen ID
 * @param {object} allergenData - Updated allergen data
 */
export const updateAllergen = (id, allergenData) => API.put(`/allergens/${id}`, allergenData);

/**
 * Deletes an allergen.
 * @param {string} id - Allergen ID
 */
export const deleteAllergen = (id) => API.delete(`/allergens/${id}`);

/**
 * Fetches a single allergen by ID.
 * @param {string} id - Allergen ID
 */
export const fetchAllergen = (id) => API.get(`/allergens/${id}`);

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * Health check endpoint.
 */
export const healthCheck = () => API.get('/health');