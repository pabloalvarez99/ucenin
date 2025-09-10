/**
 * @file Tests for useToast hook
 * @description Unit tests covering toast functionality and state management
 */

import { renderHook, act } from '@testing-library/react'
import { useToast } from '../useToast'

// Mock timers for testing setTimeout behavior
jest.useFakeTimers()

describe('useToast Hook', () => {
  afterEach(() => {
    jest.clearAllTimers()
  })

  it('should initialize with empty toasts array', () => {
    const { result } = renderHook(() => useToast())
    expect(result.current.toasts).toEqual([])
  })

  it('should add a toast', () => {
    const { result } = renderHook(() => useToast())

    act(() => {
      result.current.addToast({
        message: 'Test message',
        type: 'success'
      })
    })

    expect(result.current.toasts).toHaveLength(1)
    expect(result.current.toasts[0].message).toBe('Test message')
    expect(result.current.toasts[0].type).toBe('success')
    expect(result.current.toasts[0].id).toBeDefined()
  })

  it('should add multiple toasts', () => {
    const { result } = renderHook(() => useToast())

    act(() => {
      result.current.addToast({ message: 'First', type: 'info' })
      result.current.addToast({ message: 'Second', type: 'error' })
    })

    expect(result.current.toasts).toHaveLength(2)
    expect(result.current.toasts[0].message).toBe('First')
    expect(result.current.toasts[1].message).toBe('Second')
  })

  it('should remove toast manually', () => {
    const { result } = renderHook(() => useToast())

    let toastId: string

    act(() => {
      toastId = result.current.addToast({
        message: 'Test message',
        type: 'success'
      })
    })

    expect(result.current.toasts).toHaveLength(1)

    act(() => {
      result.current.removeToast(toastId)
    })

    expect(result.current.toasts).toHaveLength(0)
  })

  it('should auto-remove toast after duration', () => {
    const { result } = renderHook(() => useToast())

    act(() => {
      result.current.addToast({
        message: 'Test message',
        type: 'success',
        duration: 1000
      })
    })

    expect(result.current.toasts).toHaveLength(1)

    act(() => {
      jest.advanceTimersByTime(1000)
    })

    expect(result.current.toasts).toHaveLength(0)
  })

  it('should use default duration if not provided', () => {
    const { result } = renderHook(() => useToast())

    act(() => {
      result.current.addToast({
        message: 'Test message',
        type: 'success'
      })
    })

    expect(result.current.toasts).toHaveLength(1)

    // Default duration should be 5000ms
    act(() => {
      jest.advanceTimersByTime(4999)
    })
    expect(result.current.toasts).toHaveLength(1)

    act(() => {
      jest.advanceTimersByTime(1)
    })
    expect(result.current.toasts).toHaveLength(0)
  })

  it('should provide convenience methods', () => {
    const { result } = renderHook(() => useToast())

    act(() => {
      result.current.success('Success message')
      result.current.error('Error message')
      result.current.warning('Warning message')
      result.current.info('Info message')
    })

    expect(result.current.toasts).toHaveLength(4)
    expect(result.current.toasts.find(t => t.type === 'success')?.message).toBe('Success message')
    expect(result.current.toasts.find(t => t.type === 'error')?.message).toBe('Error message')
    expect(result.current.toasts.find(t => t.type === 'warning')?.message).toBe('Warning message')
    expect(result.current.toasts.find(t => t.type === 'info')?.message).toBe('Info message')
  })

  it('should include title when provided', () => {
    const { result } = renderHook(() => useToast())

    act(() => {
      result.current.success('Success message', 'Success Title')
    })

    expect(result.current.toasts[0].title).toBe('Success Title')
    expect(result.current.toasts[0].message).toBe('Success message')
  })

  it('should generate unique IDs for each toast', () => {
    const { result } = renderHook(() => useToast())

    let id1: string, id2: string

    act(() => {
      id1 = result.current.addToast({ message: 'First', type: 'info' })
      id2 = result.current.addToast({ message: 'Second', type: 'info' })
    })

    expect(id1).not.toBe(id2)
    expect(result.current.toasts[0].id).toBe(id1)
    expect(result.current.toasts[1].id).toBe(id2)
  })
})