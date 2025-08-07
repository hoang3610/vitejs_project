#!/bin/bash

# Script tạo cấu trúc React + Vite + TypeScript Project
echo "🚀 Đang tạo cấu trúc React + Vite + TypeScript Project..."

# Tạo project với Vite
echo "📦 Tạo project với Vite..."
npm create vite@latest my-react-app -- --template react-ts
cd my-react-app

# Cài đặt dependencies cơ bản
echo "📦 Cài đặt dependencies..."
npm install

# Cài đặt các package bổ sung
echo "📦 Cài đặt các package bổ sung..."
npm install react-router-dom
npm install @types/node -D
npm install axios
npm install zustand
npm install lodash date-fns
npm install @types/lodash -D
npm install eslint prettier eslint-config-prettier eslint-plugin-prettier -D
npm install @typescript-eslint/eslint-plugin @typescript-eslint/parser -D
npm install eslint-plugin-react eslint-plugin-react-hooks -D

# Tạo cấu trúc thư mục
echo "📁 Tạo cấu trúc thư mục..."

# Tạo thư mục app
mkdir -p src/app/store/slices

# Tạo thư mục shared
mkdir -p src/shared/components/Layout
mkdir -p src/shared/components/UI/Button
mkdir -p src/shared/components/UI/Modal
mkdir -p src/shared/components/UI/Input
mkdir -p src/shared/hooks
mkdir -p src/shared/services
mkdir -p src/shared/utils
mkdir -p src/shared/types
mkdir -p src/shared/styles

# Tạo thư mục features
mkdir -p src/features/auth/components
mkdir -p src/features/auth/pages
mkdir -p src/features/auth/hooks
mkdir -p src/features/auth/services
mkdir -p src/features/auth/types

mkdir -p src/features/dashboard/components
mkdir -p src/features/dashboard/pages
mkdir -p src/features/dashboard/hooks
mkdir -p src/features/dashboard/services
mkdir -p src/features/dashboard/types

mkdir -p src/features/users/components
mkdir -p src/features/users/pages
mkdir -p src/features/users/hooks
mkdir -p src/features/users/services
mkdir -p src/features/users/types

mkdir -p src/features/products/components
mkdir -p src/features/products/pages
mkdir -p src/features/products/hooks
mkdir -p src/features/products/services
mkdir -p src/features/products/types

# Tạo thư mục router
mkdir -p src/router

# Tạo các file cấu hình
echo "📝 Tạo các file cấu hình..."

# Tạo file .env
cat > .env << 'EOF'
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=My React App
VITE_APP_VERSION=1.0.0
EOF

# Tạo file .env.example
cat > .env.example << 'EOF'
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=My React App
VITE_APP_VERSION=1.0.0
EOF

echo "✅ Cấu trúc project đã được tạo thành công!"
echo "📋 Tiếp theo hãy copy các file cấu hình từ artifacts khác"
echo "🎯 Để chạy project: npm run dev"