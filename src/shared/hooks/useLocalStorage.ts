// src/shared/hooks/useLocalStorage.ts
// Hook để quản lý localStorage với TypeScript

import { useState, useEffect } from 'react'

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  // State để lưu trữ giá trị
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Lấy từ localStorage khi component mount
      const item = window.localStorage.getItem(key)
      
      // Parse stored json hoặc trả về initialValue nếu không có
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      // Nếu có lỗi thì trả về initialValue
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // Function để set giá trị vào localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Cho phép value là function để update giống useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      
      // Lưu vào state
      setStoredValue(valueToStore)
      
      // Lưu vào localStorage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  return [storedValue, setValue]
}