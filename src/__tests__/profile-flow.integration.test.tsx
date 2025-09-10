/**
 * @file Integration tests for profile management flow
 * @description End-to-end tests for profile creation and username validation
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ProfilePage from '@/app/profile/page'

// Mock next/navigation
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

// Mock useAuth hook
const mockCreateProfile = jest.fn()
const mockUpdateProfile = jest.fn()
const mockCheckUsernameAvailable = jest.fn()

jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: { id: 'test-user-id' },
    profile: null,
    createProfile: mockCreateProfile,
    updateProfile: mockUpdateProfile,
    checkUsernameAvailable: mockCheckUsernameAvailable,
  }),
}))

describe('Profile Management Flow Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  describe('Profile Creation Flow', () => {
    it('should create profile with valid username', async () => {
      mockCheckUsernameAvailable.mockResolvedValue(true)
      mockCreateProfile.mockResolvedValue({ id: 'test-user-id', username: 'testuser' })
      
      render(<ProfilePage />)
      
      // Fill in username
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'testuser' } })
      
      // Wait for debounced availability check
      jest.advanceTimersByTime(500)
      
      await waitFor(() => {
        expect(mockCheckUsernameAvailable).toHaveBeenCalledWith('testuser')
      })
      
      // Should show available indicator
      await waitFor(() => {
        expect(screen.getByText('Username disponible')).toBeInTheDocument()
      })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /crear perfil/i }))
      
      await waitFor(() => {
        expect(mockCreateProfile).toHaveBeenCalledWith('testuser')
        expect(mockPush).toHaveBeenCalledWith('/chat')
      })
    })

    it('should reject invalid usernames', async () => {
      render(<ProfilePage />)
      
      // Test short username
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'ab' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /crear perfil/i }))
      
      await waitFor(() => {
        expect(screen.getByText('Username debe tener al menos 3 caracteres')).toBeInTheDocument()
      })
      
      expect(mockCreateProfile).not.toHaveBeenCalled()
    })

    it('should reject taken usernames', async () => {
      mockCheckUsernameAvailable.mockResolvedValue(false)
      
      render(<ProfilePage />)
      
      // Fill in taken username
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'takenuser' } })
      
      // Wait for availability check
      jest.advanceTimersByTime(500)
      
      await waitFor(() => {
        expect(screen.getByText('Username no disponible')).toBeInTheDocument()
      })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /crear perfil/i }))
      
      await waitFor(() => {
        expect(screen.getByText('Este username no está disponible')).toBeInTheDocument()
      })
      
      expect(mockCreateProfile).not.toHaveBeenCalled()
    })

    it('should sanitize username input', async () => {
      render(<ProfilePage />)
      
      // Try to input invalid characters
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'User-Name!' } })
      
      // Should be sanitized to lowercase alphanumeric + underscores only
      expect(usernameInput).toHaveValue('username')
    })
  })

  describe('Username Validation', () => {
    it('should show loading indicator while checking availability', async () => {
      // Mock delayed response
      mockCheckUsernameAvailable.mockImplementation(
        () => new Promise(resolve => setTimeout(() => resolve(true), 1000))
      )
      
      render(<ProfilePage />)
      
      // Fill in username
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'testuser' } })
      
      // Wait for debounced call
      jest.advanceTimersByTime(500)
      
      // Should show loading spinner
      await waitFor(() => {
        expect(screen.getByRole('status')).toBeInTheDocument() // Loading spinner
      })
    })

    it('should debounce username availability checks', async () => {
      mockCheckUsernameAvailable.mockResolvedValue(true)
      
      render(<ProfilePage />)
      
      const usernameInput = screen.getByPlaceholderText('tu_username')
      
      // Type multiple characters quickly
      fireEvent.change(usernameInput, { target: { value: 'a' } })
      fireEvent.change(usernameInput, { target: { value: 'ab' } })
      fireEvent.change(usernameInput, { target: { value: 'abc' } })
      
      // Only advance timer once
      jest.advanceTimersByTime(500)
      
      // Should only make one API call
      await waitFor(() => {
        expect(mockCheckUsernameAvailable).toHaveBeenCalledTimes(1)
        expect(mockCheckUsernameAvailable).toHaveBeenCalledWith('abc')
      })
    })

    it('should not check availability for short usernames', async () => {
      render(<ProfilePage />)
      
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'ab' } })
      
      jest.advanceTimersByTime(500)
      
      // Should not make API call for short username
      expect(mockCheckUsernameAvailable).not.toHaveBeenCalled()
      
      // Should show unavailable indicator
      await waitFor(() => {
        expect(screen.getByText('Username no disponible')).toBeInTheDocument()
      })
    })

    it('should show appropriate validation messages', () => {
      render(<ProfilePage />)
      
      // Check helper text is shown
      expect(screen.getByText(/Solo letras minúsculas, números y guiones bajos/)).toBeInTheDocument()
    })
  })

  describe('Form Validation', () => {
    it('should require username field', async () => {
      render(<ProfilePage />)
      
      // Submit empty form
      fireEvent.click(screen.getByRole('button', { name: /crear perfil/i }))
      
      await waitFor(() => {
        expect(screen.getByText('El username es requerido')).toBeInTheDocument()
      })
    })

    it('should enforce minimum length', async () => {
      render(<ProfilePage />)
      
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'ab' } })
      
      fireEvent.click(screen.getByRole('button', { name: /crear perfil/i }))
      
      await waitFor(() => {
        expect(screen.getByText('Username debe tener al menos 3 caracteres')).toBeInTheDocument()
      })
    })

    it('should handle creation errors gracefully', async () => {
      mockCheckUsernameAvailable.mockResolvedValue(true)
      mockCreateProfile.mockRejectedValue(new Error('duplicate key'))
      
      render(<ProfilePage />)
      
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'testuser' } })
      
      jest.advanceTimersByTime(500)
      
      await waitFor(() => {
        expect(screen.getByText('Username disponible')).toBeInTheDocument()
      })
      
      fireEvent.click(screen.getByRole('button', { name: /crear perfil/i }))
      
      await waitFor(() => {
        expect(screen.getByText('Este username ya está en uso')).toBeInTheDocument()
      })
    })
  })

  describe('Loading States', () => {
    it('should disable form during submission', async () => {
      mockCheckUsernameAvailable.mockResolvedValue(true)
      mockCreateProfile.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({}), 1000)))
      
      render(<ProfilePage />)
      
      const usernameInput = screen.getByPlaceholderText('tu_username')
      fireEvent.change(usernameInput, { target: { value: 'testuser' } })
      
      jest.advanceTimersByTime(500)
      
      await waitFor(() => {
        expect(screen.getByText('Username disponible')).toBeInTheDocument()
      })
      
      const submitButton = screen.getByRole('button', { name: /crear perfil/i })
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(submitButton).toBeDisabled()
      })
    })
  })
})