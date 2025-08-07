// vite.config.ts
// Cấu hình Vite với path aliases và các tối ưu hóa

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  
  // Cấu hình path aliases để import dễ dàng
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/shared/components'),
      '@/hooks': path.resolve(__dirname, './src/shared/hooks'),
      '@/services': path.resolve(__dirname, './src/shared/services'),
      '@/utils': path.resolve(__dirname, './src/shared/utils'),
      '@/types': path.resolve(__dirname, './src/shared/types'),
      '@/features': path.resolve(__dirname, './src/features'),
    },
  },
  
  // Cấu hình dev server
  server: {
    port: 3000,
    open: true, // Tự động mở browser
    host: true, // Cho phép truy cập từ mạng nội bộ
  },
  
  // Cấu hình build
  build: {
    outDir: 'dist',
    sourcemap: true, // Tạo sourcemap để debug
    rollupOptions: {
      output: {
        // Tách code thành chunks nhỏ
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
        },
      },
    },
  },
  
  // Tối ưu hóa dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
})