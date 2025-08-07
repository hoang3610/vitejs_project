// src/shared/services/api.ts
// Cấu hình Axios instance với interceptors

import axios, { AxiosError, AxiosResponse } from 'axios'

// Tạo Axios instance với cấu hình cơ bản
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - thêm token vào header
api.interceptors.request.use(
  (config) => {
    // Lấy token từ localStorage
    const token = localStorage.getItem('access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Log request trong development
    if (import.meta.env.DEV) {
      console.log('🚀 Request:', config.method?.toUpperCase(), config.url)
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - xử lý response và error
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response trong development
    if (import.meta.env.DEV) {
      console.log('✅ Response:', response.status, response.config.url)
    }
    
    return response
  },
  (error: AxiosError) => {
    // Log error trong development
    if (import.meta.env.DEV) {
      console.error('❌ Error:', error.response?.status, error.config?.url)
    }
    
    // Xử lý các trường hợp error phổ biến
    if (error.response?.status === 401) {
      // Token hết hạn hoặc không hợp lệ
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      window.location.href = '/login'
    } else if (error.response?.status === 403) {
      // Không có quyền truy cập
      console.error('Access forbidden')
    } else if (error.response?.status >= 500) {
      // Server error
      console.error('Server error occurred')
    }
    
    return Promise.reject(error)
  }
)

// Utility functions cho các HTTP methods
export const apiService = {
  // GET request
  get: <T = any>(url: string, params?: any): Promise<T> => {
    return api.get(url, { params }).then((response) => response.data)
  },
  
  // POST request
  post: <T = any>(url: string, data?: any): Promise<T> => {
    return api.post(url, data).then((response) => response.data)
  },
  
  // PUT request
  put: <T = any>(url: string, data?: any): Promise<T> => {
    return api.put(url, data).then((response) => response.data)
  },
  
  // PATCH request
  patch: <T = any>(url: string, data?: any): Promise<T> => {
    return api.patch(url, data).then((response) => response.data)
  },
  
  // DELETE request
  delete: <T = any>(url: string): Promise<T> => {
    return api.delete(url).then((response) => response.data)
  },
}

export default api