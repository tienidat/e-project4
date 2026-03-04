/**
 * API Client cho TechShop
 * Base URL: http://localhost:8080/api
 */

import { User } from "../types";

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const TOKEN_KEY = 'techshop_token';
const USER_KEY = 'techshop_user';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuth(token: string, user: User) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getStoredUser() {
  try {
    const u = localStorage.getItem(USER_KEY);
    return u ? JSON.parse(u) : null;
  } catch {
    return null;
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || data.error || `HTTP ${res.status}`);
  }
  // Backend trả về { success, message, data } cho nhiều endpoint
  if (data && typeof data === 'object' && 'data' in data && data.success !== false) {
    return data.data as T;
  }
  return data as T;
}

// Auth
export const authApi = {
  login: (email: string, password: string) =>
    request<{ success: boolean; data?: any; message?: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (data: { name: string; email: string; phone: string; password: string }) =>
    request<{ success: boolean; data?: any; message?: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Products
export const productsApi = {
  getAll: (params?: { category?: string; search?: string; page?: number; size?: number }) => {
    const search = new URLSearchParams();
    if (params?.category) search.set('category', params.category);
    if (params?.search) search.set('search', params.search);
    if (params?.page != null) search.set('page', String(params.page));
    if (params?.size != null) search.set('size', String(params.size ?? 12));
    const q = search.toString();
    return request<any>(`/products${q ? `?${q}` : ''}`);
  },
  getById: (id: number | string) => request<any>(`/products/${id}`),
  create: (data: any) =>
    request<any>('/products', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number | string, data: any) =>
    request<any>(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number | string) =>
    request<void>(`/products/${id}`, { method: 'DELETE' }),
  updateStock: (id: number | string, inStock: number) =>
    request<any>(`/products/${id}/stock`, {
      method: 'PATCH',
      body: JSON.stringify({ inStock }),
    }),
};

// Categories
export const categoriesApi = {
  getAll: () => request<any[]>('/categories'),
  getById: (id: number | string) => request<any>(`/categories/${id}`),
  create: (data: { name: string; slug: string; icon?: string }) =>
    request<any>('/categories', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number | string, data: { name: string; slug: string; icon?: string }) =>
    request<any>(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number | string) =>
    request<void>(`/categories/${id}`, { method: 'DELETE' }),
};

// Orders
export const ordersApi = {
  create: (data: {
    items: { productId: number; quantity: number }[];
    shippingInfo: { name: string; phone: string; email: string; address: string; note?: string };
    paymentMethod: 'cod' | 'momo';
  }) => request<any>('/orders', { method: 'POST', body: JSON.stringify(data) }),
  getMyOrders: (page = 0, size = 10) =>
    request<any>(`/orders/my-orders?page=${page}&size=${size}`),
  getById: (id: number | string) => request<any>(`/orders/${id}`),
};

// Reviews
export const reviewsApi = {
  getByProduct: (productId: number | string) =>
    request<any[]>(`/reviews/product/${productId}`),
  create: (data: { productId: number; rating: number; comment: string }) =>
    request<any>('/reviews', { method: 'POST', body: JSON.stringify(data) }),
};

// Admin
export const adminApi = {
  dashboard: {
    stats: () => request<any>('/admin/dashboard/stats'),
    revenue: (months = 6) => request<any[]>(`/admin/dashboard/revenue?months=${months}`),
    topProducts: (limit = 5) => request<any[]>(`/admin/dashboard/top-products?limit=${limit}`),
    recentOrders: (limit = 5) => request<any[]>(`/admin/dashboard/recent-orders?limit=${limit}`),
  },
  orders: {
    getAll: (params?: { status?: string; search?: string; page?: number; size?: number }) => {
      const search = new URLSearchParams();
      if (params?.status) search.set('status', params.status);
      if (params?.search) search.set('search', params.search || '');
      if (params?.page != null) search.set('page', String(params.page));
      if (params?.size != null) search.set('size', String(params.size ?? 10));
      const q = search.toString();
      return request<any>(`/admin/orders${q ? `?${q}` : ''}`);
    },
    updateStatus: (id: number | string, status: string) =>
      request<any>(`/admin/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }),
  },
  users: {
    getAll: (params?: { search?: string; page?: number; size?: number }) => {
      const search = new URLSearchParams();
      if (params?.search) search.set('search', params.search || '');
      if (params?.page != null) search.set('page', String(params.page));
      if (params?.size != null) search.set('size', String(params.size ?? 10));
      const q = search.toString();
      return request<any>(`/admin/users${q ? `?${q}` : ''}`);
    },
    toggleLock: (id: number | string, isLocked: boolean) =>
      request<any>(`/admin/users/${id}/lock`, {
        method: 'PATCH',
        body: JSON.stringify({ isLocked }),
      }),
    updateRole: (id: number | string, role: string) =>
      request<any>(`/admin/users/${id}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role }),
      }),
  },
  reviews: {
    getAll: (params?: { approved?: boolean; page?: number; size?: number }) => {
      const search = new URLSearchParams();
      if (params?.approved !== undefined) search.set('approved', String(params.approved));
      if (params?.page != null) search.set('page', String(params.page));
      if (params?.size != null) search.set('size', String(params.size ?? 10));
      const q = search.toString();
      return request<any>(`/reviews${q ? `?${q}` : ''}`);
    },
    approve: (id: number | string) =>
      request<any>(`/reviews/${id}/approve`, { method: 'PATCH' }),
    reject: (id: number | string) =>
      request<any>(`/reviews/${id}/reject`, { method: 'PATCH' }),
    delete: (id: number | string) =>
      request<void>(`/reviews/${id}`, { method: 'DELETE' }),
  },
};
