// src/router/index.tsx
// Cấu hình routing cho ứng dụng

import { createBrowserRouter, Navigate } from 'react-router-dom'
// import { Layout } from '@/components/Layout'


import PrivateRoute from './PrivateRoute'
import PublicRoute from './PublicRoute'

// Lazy load các pages để tối ưu performance
import { lazy, Suspense } from 'react'

// Lazy load auth pages
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'))

// Lazy load main pages
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'))
const UsersPage = lazy(() => import('@/features/users/pages/UsersPage'))
const UserDetailPage = lazy(() => import('@/features/users/pages/UserDetailPage'))
const ProductsPage = lazy(() => import('@/features/products/pages/ProductsPage'))

// Loading component
const Loading = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
  </div>
)

// Wrapper component với Suspense
const SuspenseWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<Loading />}>
    {children}
  </Suspense>
)

export const router = createBrowserRouter([
  // Public routes
  {
    path: '/login',
    element: (
      <PublicRoute>
        <SuspenseWrapper>
          <LoginPage />
        </SuspenseWrapper>
      </PublicRoute>
    ),
  },
  {
    path: '/register',
    element: (
      <PublicRoute>
        <SuspenseWrapper>
          <RegisterPage />
        </SuspenseWrapper>
      </PublicRoute>
    ),
  },
  
  // Private routes với Layout
  {
    path: '/',
    element: (
      <PrivateRoute>
        <Layout />
      </PrivateRoute>
    ),
    children: [
      // Dashboard
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <DashboardPage />
          </SuspenseWrapper>
        ),
      },
      
      // Users routes
      {
        path: 'users',
        children: [
          {
            index: true,
            element: (
              <SuspenseWrapper>
                <UsersPage />
              </SuspenseWrapper>
            ),
          },
          {
            path: ':id',
            element: (
              <SuspenseWrapper>
                <UserDetailPage />
              </SuspenseWrapper>
            ),
          },
        ],
      },
      
      // Products routes
      {
        path: 'products',
        element: (
          <SuspenseWrapper>
            <ProductsPage />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  
  // Catch all - redirect to dashboard
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
])