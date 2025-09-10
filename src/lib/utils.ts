/**
 * @file Utility functions
 * @description Common utility functions for string manipulation, validation, and UI helpers
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges and deduplicates CSS class names using clsx and tailwind-merge
 * @param inputs - Class name values to merge
 * @returns Merged and deduplicated class string
 * @example
 * cn('px-2 py-1', 'px-4') // returns 'py-1 px-4'
 * cn('text-red-500', undefined, 'text-blue-500') // returns 'text-blue-500'
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Creates a debounced version of a function that delays execution
 * @param func - The function to debounce
 * @param wait - The number of milliseconds to delay
 * @returns Debounced function
 * @example
 * const debouncedSearch = debounce(searchFunction, 300)
 * debouncedSearch('query') // Will execute after 300ms of no new calls
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Sanitizes user input by trimming whitespace and removing dangerous characters
 * @param input - The string to sanitize
 * @returns Cleaned string
 * @example
 * sanitizeInput('  hello<script>  ') // returns 'helloscript'
 * sanitizeInput('normal text') // returns 'normal text'
 */
export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}

/**
 * Truncates text to a maximum length and adds ellipsis
 * @param text - The text to truncate
 * @param maxLength - Maximum allowed length
 * @returns Truncated text with ellipsis if needed
 * @example
 * truncateText('Long text here', 4) // returns 'Long...'
 * truncateText('Short', 10) // returns 'Short'
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

export function formatRelativeTime(date: Date | string): string {
  const now = new Date()
  const messageDate = new Date(date)
  const diffInMs = now.getTime() - messageDate.getTime()
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)

  if (diffInMinutes < 1) return 'ahora'
  if (diffInMinutes < 60) return `hace ${diffInMinutes}m`
  if (diffInHours < 24) return `hace ${diffInHours}h`
  if (diffInDays < 7) return `hace ${diffInDays}d`
  
  return messageDate.toLocaleDateString('es-CL')
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}