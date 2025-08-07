// src/shared/hooks/useDebounce.ts
// Hook để debounce giá trị, hữu ích cho search

import { useState, useEffect } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
  // State để lưu trữ giá trị debounced
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    // Update debounced value sau delay
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // Cancel timeout nếu value thay đổi (cleanup function)
    // Điều này ngăn debounced value update nếu value thay đổi
    // trong khoảng thời gian delay
    return () => {
      clearTimeout(handler)
    }
  }, [value, delay]) // Chỉ re-run effect nếu value hoặc delay thay đổi

  return debouncedValue
}

// Hook mở rộng với callback
export function useDebounceCallback<T extends any[]>(
  callback: (...args: T) => void,
  delay: number
): (...args: T) => void {
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout>()

  const debouncedCallback = (...args: T) => {
    // Clear timeout trước đó nếu có
    if (debounceTimer) {
      clearTimeout(debounceTimer)
    }

    // Set timeout mới
    const timer = setTimeout(() => {
      callback(...args)
    }, delay)

    setDebounceTimer(timer)
  }

  // Cleanup timer khi component unmount
  useEffect(() => {
    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer)
      }
    }
  }, [debounceTimer])

  return debouncedCallback
}