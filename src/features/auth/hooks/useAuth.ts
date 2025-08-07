// src/features/auth/hooks/useAuth.ts
// Hook để quản lý authentication state

import { useState, useEffect } from 'react'
import { useLocalStorage } from '@/hooks'
import { authApi } from '../services/authApi'
import { 
  LoginDto, 
  RegisterDto, 
  AuthState,
  ChangePasswordDto,
  ForgotPasswordDto,
  ResetPasswordDto 
} from '../types'
import { User } from '@/types'

const initialAuthState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>(initialAuthState)
  const [storedToken, setStoredToken] = useLocalStorage<string | null>('access_token', null)
  const [storedRefreshToken, setStoredRefreshToken] = useLocalStorage<string | null>('refresh_token', null)

  // Khởi tạo auth state từ localStorage
  useEffect(() => {
    const initAuth = async () => {
      if (storedToken && storedRefreshToken) {
        try {
          // Verify token bằng cách lấy thông tin user
          const user = await authApi.getCurrentUser()
          setAuthState({
            user,
            accessToken: storedToken,
            refreshToken: storedRefreshToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        } catch (error) {
          // Token không hợp lệ, clear localStorage
          setStoredToken(null)
          setStoredRefreshToken(null)
          setAuthState(prev => ({ ...prev, isLoading: false }))
        }
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false }))
      }
    }

    initAuth()
  }, [storedToken, storedRefreshToken])

  // Đăng nhập
  const login = async (credentials: LoginDto) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }))
      
      const response = await authApi.login(credentials)
      
      // Lưu tokens vào localStorage
      setStoredToken(response.accessToken)
      setStoredRefreshToken(response.refreshToken)
      
      // Update state
      setAuthState({
        user: response.user,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      })
      
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed'
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }))
      throw error
    }
  }

  // Đăng ký
  const register = async (userData: RegisterDto) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }))
      
      const response = await authApi.register(userData)
      
      // Lưu tokens vào localStorage
      setStoredToken(response.accessToken)
      setStoredRefreshToken(response.refreshToken)
      
      // Update state
      setAuthState({
        user: response.user,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      })
      
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Registration failed'
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }))
      throw error
    }
  }

  // Đăng xuất
  const logout = async () => {
    try {
      if (authState.refreshToken) {
        await authApi.logout(authState.refreshToken)
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear localStorage và state
      setStoredToken(null)
      setStoredRefreshToken(null)
      setAuthState(initialAuthState)
    }
  }

  // Làm mới token
  const refreshToken = async () => {
    try {
      if (!authState.refreshToken) {
        throw new Error('No refresh token available')
      }
      
      const response = await authApi.refreshToken(authState.refreshToken)
      
      // Update tokens
      setStoredToken(response.accessToken)
      setStoredRefreshToken(response.refreshToken)
      
      setAuthState(prev => ({
        ...prev,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        user: response.user,
      }))
      
    } catch (error) {
      // Refresh failed, logout user
      logout()
      throw error
    }
  }

  // Cập nhật thông tin user
  const updateUser = async (userData: Partial<User>) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }))
      
      const updatedUser = await authApi.updateProfile(userData)
      
      setAuthState(prev => ({
        ...prev,
        user: updatedUser,
        isLoading: false,
      }))
      
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Update failed'
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }))
      throw error
    }
  }

  // Đổi mật khẩu
  const changePassword = async (data: ChangePasswordDto) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }))
      await authApi.changePassword(data)
      setAuthState(prev => ({ ...prev, isLoading: false }))
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Password change failed'
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }))
      throw error
    }
  }

  // Quên mật khẩu
  const forgotPassword = async (data: ForgotPasswordDto) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }))
      await authApi.forgotPassword(data)
      setAuthState(prev => ({ ...prev, isLoading: false }))
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to send reset email'
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }))
      throw error
    }
  }

  // Reset mật khẩu
  const resetPassword = async (data: ResetPasswordDto) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true, error: null }))
      await authApi.resetPassword(data)
      setAuthState(prev => ({ ...prev, isLoading: false }))
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Password reset failed'
      setAuthState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: errorMessage 
      }))
      throw error
    }
  }

  // Clear error
  const clearError = () => {
    setAuthState(prev => ({ ...prev, error: null }))
  }

  return {
    // State
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    isLoading: authState.isLoading,
    error: authState.error,
    
    // Actions
    login,
    register,
    logout,
    refreshToken,
    updateUser,
    changePassword,
    forgotPassword,
    resetPassword,
    clearError,
  }
}