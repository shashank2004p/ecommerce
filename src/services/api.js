/**
 * Central API service layer.
 * All HTTP requests go through this module.
 * Base URL from env: VITE_API_BASE_URL
 */
import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.DEV ? 'http://localhost:3000/api' : '');
const api = axios.create({
  baseURL: baseURL || '/api',
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach auth token if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401, normalize errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      // Optional: redirect to login or emit event for context to handle
      window.dispatchEvent(new CustomEvent('auth:logout'));
    }
    return Promise.reject(error);
  }
);

// ——— Auth ———
export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (payload) => api.post('/auth/register', payload),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (payload) => api.patch('/auth/profile', payload),
};

// ——— Products ———
export const productsApi = {
  list: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getHero: () => api.get('/products/hero'),
  getCategories: () => api.get('/products/categories'),
  getBrands: () => api.get('/products/brands'),
};

// ——— Orders ———
export const ordersApi = {
  list: (params) => api.get('/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  create: (payload) => api.post('/orders', payload),
  createPayment: (orderId) => api.post(`/orders/${orderId}/create-payment`),
  verifyPayment: (orderId, payload) => api.post(`/orders/${orderId}/verify-payment`, payload),
};

export default api;
