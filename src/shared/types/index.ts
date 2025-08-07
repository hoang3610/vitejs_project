// src/shared/types/index.ts
// Định nghĩa các types chung cho toàn ứng dụng

// API Response types
export interface ApiResponse<T = any> {
    success: boolean
    data: T
    message?: string
    error?: string
  }
  
  export interface PaginatedResponse<T = any> {
    data: T[]
    pagination: {
      page: number
      limit: number
      total: number
      totalPages: number
    }
  }
  
  // Common entity types
  export interface BaseEntity {
    id: string
    createdAt: string
    updatedAt: string
  }
  
  export interface User extends BaseEntity {
    email: string
    name: string
    avatar?: string
    role: UserRole
    isActive: boolean
  }
  
  export type UserRole = 'admin' | 'user' | 'moderator'
  
  // Form validation types
  export interface ValidationError {
    field: string
    message: string
  }
  
  export interface FormState<T = any> {
    data: T
    errors: ValidationError[]
    isSubmitting: boolean
    isValid: boolean
  }
  
  // Loading states
  export interface LoadingState {
    isLoading: boolean
    error: string | null
  }
  
  export interface AsyncState<T = any> extends LoadingState {
    data: T | null
  }
  
  // Route types
  export interface RouteConfig {
    path: string
    component: React.ComponentType
    isPrivate?: boolean
    roles?: UserRole[]
  }
  
  // Table/List types
  export interface TableColumn<T = any> {
    key: keyof T
    title: string
    sortable?: boolean
    render?: (value: any, record: T) => React.ReactNode
  }
  
  export interface SortConfig {
    field: string
    direction: 'asc' | 'desc'
  }
  
  export interface FilterConfig {
    field: string
    value: any
    operator?: 'eq' | 'ne' | 'gt' | 'lt' | 'contains' | 'startsWith' | 'endsWith'
  }
  
  // Modal/Dialog types
  export interface ModalProps {
    isOpen: boolean
    onClose: () => void
    title?: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
  }
  
  // Notification types
  export type NotificationType = 'success' | 'error' | 'warning' | 'info'
  
  export interface Notification {
    id: string
    type: NotificationType
    title: string
    message?: string
    duration?: number
  }
  
  // Theme types
  export type ThemeMode = 'light' | 'dark' | 'system'
  
  export interface ThemeConfig {
    mode: ThemeMode
    primaryColor: string
    borderRadius: number
  }
  
  // Utility types
  export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
  export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>
  
  // Environment types
  export interface ImportMetaEnv {
    readonly VITE_API_URL: string
    readonly VITE_APP_NAME: string
    readonly VITE_APP_VERSION: string
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv
  }