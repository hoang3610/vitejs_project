// src/features/auth/services/authApi.ts
// API service cho Auth module

import { apiService } from '@/services/api'
import { 
  LoginDto, 
  RegisterDto, 
  AuthResponse, 
  ForgotPasswordDto,
  ResetPasswordDto,
  ChangePasswordDto 
} from '../types'
import { User } from '@/types'

export const authApi = {
  // Đăng nhập
  login: async (credentials: LoginDto): Promise<AuthResponse> => {
    return apiService.post<AuthResponse>('/auth/login', credentials)
  },

  // Đăng ký
  register: async (userData: RegisterDto): Promise<AuthResponse> => {
    return apiService.post<AuthResponse>('/auth/register', userData)
  },

  // Làm mới token
  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    return apiService.post<AuthResponse>('/auth/refresh', { refreshToken })
  },

  // Đăng xuất
  logout: async (refreshToken: string): Promise<void> => {
    return apiService.post('/auth/logout', { refreshToken })
  },

  // Lấy thông tin user hiện tại
  getCurrentUser: async (): Promise<User> => {
    return apiService.get<User>('/auth/me')
  },

  // Cập nhật profile
  updateProfile: async (userData: Partial<User>): Promise<User> => {
    return apiService.put<User>('/auth/profile', userData)
  },

  // Đổi mật khẩu
  changePassword: async (data: ChangePasswordDto): Promise<void> => {
    return apiService.post('/auth/change-password', data)
  },

  // Quên mật khẩu - gửi email reset
  forgotPassword: async (data: ForgotPasswordDto): Promise<void> => {
    return apiService.post('/auth/forgot-password', data)
  },

  // Reset mật khẩu
  resetPassword: async (data: ResetPasswordDto): Promise<void> => {
    return apiService.post('/auth/reset-password', data)
  },

  // Verify email
  verifyEmail: async (token: string): Promise<void> => {
    return apiService.post('/auth/verify-email', { token })
  },

  // Resend verification email
  resendVerification: async (email: string): Promise<void> => {
    return apiService.post('/auth/resend-verification', { email })
  },
}