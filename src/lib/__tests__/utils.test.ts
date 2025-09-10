/**
 * @file Tests for utility functions
 * @description Unit tests covering utility functions for string manipulation, validation, and formatting
 */

import {
  cn,
  debounce,
  sanitizeInput,
  truncateText,
  formatRelativeTime,
  isValidEmail,
  generateId,
} from '../utils'

describe('Utility Functions', () => {
  describe('cn (className merger)', () => {
    it('should merge class names correctly', () => {
      expect(cn('class1', 'class2')).toContain('class1')
      expect(cn('class1', 'class2')).toContain('class2')
    })

    it('should handle conditional classes', () => {
      expect(cn('base', true && 'conditional')).toContain('conditional')
      expect(cn('base', false && 'conditional')).not.toContain('conditional')
    })

    it('should handle undefined and null values', () => {
      expect(cn('base', undefined, null)).toContain('base')
    })
  })

  describe('debounce', () => {
    jest.useFakeTimers()

    it('should delay function execution', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 1000)
      
      debouncedFn()
      expect(mockFn).not.toHaveBeenCalled()
      
      jest.advanceTimersByTime(1000)
      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('should cancel previous calls', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 1000)
      
      debouncedFn()
      debouncedFn()
      debouncedFn()
      
      jest.advanceTimersByTime(1000)
      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    afterEach(() => {
      jest.clearAllTimers()
    })
  })

  describe('sanitizeInput', () => {
    it('should trim whitespace', () => {
      expect(sanitizeInput('  hello  ')).toBe('hello')
    })

    it('should remove dangerous characters', () => {
      expect(sanitizeInput('hello<script>')).toBe('helloscript')
      expect(sanitizeInput('hello>world')).toBe('helloworld')
    })

    it('should handle empty strings', () => {
      expect(sanitizeInput('')).toBe('')
      expect(sanitizeInput('   ')).toBe('')
    })
  })

  describe('truncateText', () => {
    it('should truncate long text', () => {
      const longText = 'This is a very long text that should be truncated'
      expect(truncateText(longText, 10)).toBe('This is a ...')
    })

    it('should not truncate short text', () => {
      const shortText = 'Short'
      expect(truncateText(shortText, 10)).toBe('Short')
    })

    it('should handle exact length', () => {
      const text = 'Exactly10!'
      expect(truncateText(text, 10)).toBe('Exactly10!')
    })
  })

  describe('formatRelativeTime', () => {
    const now = new Date('2024-01-01T12:00:00Z')
    
    beforeEach(() => {
      jest.useFakeTimers()
      jest.setSystemTime(now)
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it('should format recent times', () => {
      const recent = new Date('2024-01-01T11:59:30Z') // 30 seconds ago
      expect(formatRelativeTime(recent)).toBe('ahora')
    })

    it('should format minutes ago', () => {
      const minutesAgo = new Date('2024-01-01T11:55:00Z') // 5 minutes ago
      expect(formatRelativeTime(minutesAgo)).toBe('hace 5m')
    })

    it('should format hours ago', () => {
      const hoursAgo = new Date('2024-01-01T10:00:00Z') // 2 hours ago
      expect(formatRelativeTime(hoursAgo)).toBe('hace 2h')
    })

    it('should format days ago', () => {
      const daysAgo = new Date('2023-12-30T12:00:00Z') // 2 days ago
      expect(formatRelativeTime(daysAgo)).toBe('hace 2d')
    })

    it('should format old dates', () => {
      const oldDate = new Date('2023-12-20T12:00:00Z') // 12 days ago
      expect(formatRelativeTime(oldDate)).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/)
    })
  })

  describe('isValidEmail', () => {
    it('should validate correct email formats', () => {
      expect(isValidEmail('test@example.com')).toBe(true)
      expect(isValidEmail('user.name@domain.org')).toBe(true)
      expect(isValidEmail('user+tag@example.co.uk')).toBe(true)
    })

    it('should reject invalid email formats', () => {
      expect(isValidEmail('invalid-email')).toBe(false)
      expect(isValidEmail('test@')).toBe(false)
      expect(isValidEmail('@example.com')).toBe(false)
      expect(isValidEmail('test..test@example.com')).toBe(false)
    })

    it('should handle empty or null input', () => {
      expect(isValidEmail('')).toBe(false)
    })
  })

  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId()
      const id2 = generateId()
      
      expect(id1).not.toBe(id2)
      expect(typeof id1).toBe('string')
      expect(typeof id2).toBe('string')
    })

    it('should generate IDs of correct length', () => {
      const id = generateId()
      expect(id.length).toBe(7) // Math.random().toString(36).substring(2, 9)
    })

    it('should generate alphanumeric IDs', () => {
      const id = generateId()
      expect(id).toMatch(/^[a-z0-9]+$/)
    })
  })
})