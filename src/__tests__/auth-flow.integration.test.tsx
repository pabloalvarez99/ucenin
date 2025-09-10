/**
 * @file Integration tests for authentication flow
 * @description End-to-end tests for user registration, login, and profile creation flows
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import AuthPage from '@/app/auth/page'

// Mock next/navigation
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}))

// Mock useAuth hook
const mockSignUp = jest.fn()
const mockSignIn = jest.fn()
jest.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    signUp: mockSignUp,
    signIn: mockSignIn,
  }),
}))

describe('Authentication Flow Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Registration Flow', () => {
    it('should complete registration with valid UCN email', async () => {
      mockSignUp.mockResolvedValue({ user: { id: 'test-id', email_confirmed_at: null } })
      
      render(<AuthPage />)
      
      // Switch to register mode
      fireEvent.click(screen.getByText('¿No tienes cuenta? Regístrate'))
      
      // Fill in valid UCN email
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      fireEvent.change(emailInput, { target: { value: 'test@alumnos.ucn.cl' } })
      
      // Fill in password
      const passwordInputs = screen.getAllByPlaceholderText(/Contraseña/)
      fireEvent.change(passwordInputs[0], { target: { value: 'testpassword123' } })
      fireEvent.change(passwordInputs[1], { target: { value: 'testpassword123' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /registrarse/i }))
      
      await waitFor(() => {
        expect(mockSignUp).toHaveBeenCalledWith('test@alumnos.ucn.cl', 'testpassword123')
      })
    })

    it('should reject non-UCN email addresses', async () => {
      render(<AuthPage />)
      
      // Switch to register mode
      fireEvent.click(screen.getByText('¿No tienes cuenta? Regístrate'))
      
      // Fill in invalid email
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      fireEvent.change(emailInput, { target: { value: 'test@gmail.com' } })
      
      // Fill in password
      const passwordInputs = screen.getAllByPlaceholderText(/Contraseña/)
      fireEvent.change(passwordInputs[0], { target: { value: 'testpassword123' } })
      fireEvent.change(passwordInputs[1], { target: { value: 'testpassword123' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /registrarse/i }))
      
      await waitFor(() => {
        expect(screen.getByText(/Solo se permiten correos @alumnos.ucn.cl/)).toBeInTheDocument()
      })
      
      expect(mockSignUp).not.toHaveBeenCalled()
    })

    it('should validate password confirmation', async () => {
      render(<AuthPage />)
      
      // Switch to register mode
      fireEvent.click(screen.getByText('¿No tienes cuenta? Regístrate'))
      
      // Fill in valid email
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      fireEvent.change(emailInput, { target: { value: 'test@alumnos.ucn.cl' } })
      
      // Fill in mismatched passwords
      const passwordInputs = screen.getAllByPlaceholderText(/Contraseña/)
      fireEvent.change(passwordInputs[0], { target: { value: 'password123' } })
      fireEvent.change(passwordInputs[1], { target: { value: 'different456' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /registrarse/i }))
      
      await waitFor(() => {
        expect(screen.getByText('Las contraseñas no coinciden')).toBeInTheDocument()
      })
      
      expect(mockSignUp).not.toHaveBeenCalled()
    })
  })

  describe('Login Flow', () => {
    it('should complete login with valid credentials', async () => {
      mockSignIn.mockResolvedValue({ user: { id: 'test-id' } })
      
      render(<AuthPage />)
      
      // Fill in credentials
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      const passwordInput = screen.getByPlaceholderText('Contraseña')
      
      fireEvent.change(emailInput, { target: { value: 'test@alumnos.ucn.cl' } })
      fireEvent.change(passwordInput, { target: { value: 'password123' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))
      
      await waitFor(() => {
        expect(mockSignIn).toHaveBeenCalledWith('test@alumnos.ucn.cl', 'password123')
        expect(mockPush).toHaveBeenCalledWith('/chat')
      })
    })

    it('should handle login errors gracefully', async () => {
      mockSignIn.mockRejectedValue(new Error('Invalid login credentials'))
      
      render(<AuthPage />)
      
      // Fill in credentials
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      const passwordInput = screen.getByPlaceholderText('Contraseña')
      
      fireEvent.change(emailInput, { target: { value: 'test@alumnos.ucn.cl' } })
      fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))
      
      await waitFor(() => {
        expect(screen.getByText(/Credenciales inválidas.*¿Confirmaste tu correo?/)).toBeInTheDocument()
      })
    })

    it('should switch between login and register modes', () => {
      render(<AuthPage />)
      
      // Should start in login mode
      expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument()
      expect(screen.getByText('¿No tienes cuenta? Regístrate')).toBeInTheDocument()
      
      // Switch to register
      fireEvent.click(screen.getByText('¿No tienes cuenta? Regístrate'))
      expect(screen.getByText('Registrarse')).toBeInTheDocument()
      expect(screen.getByText('¿Ya tienes cuenta? Inicia sesión')).toBeInTheDocument()
      
      // Switch back to login
      fireEvent.click(screen.getByText('¿Ya tienes cuenta? Inicia sesión'))
      expect(screen.getByText('Iniciar Sesión')).toBeInTheDocument()
    })
  })

  describe('Form Validation', () => {
    it('should validate required fields', async () => {
      render(<AuthPage />)
      
      // Submit empty form
      fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))
      
      // HTML5 validation should prevent submission
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      expect(emailInput).toBeRequired()
    })

    it('should validate password length', async () => {
      render(<AuthPage />)
      
      // Fill in email and short password
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      const passwordInput = screen.getByPlaceholderText('Contraseña')
      
      fireEvent.change(emailInput, { target: { value: 'test@alumnos.ucn.cl' } })
      fireEvent.change(passwordInput, { target: { value: '123' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))
      
      await waitFor(() => {
        expect(screen.getByText(/La contraseña debe tener al menos 6 caracteres/)).toBeInTheDocument()
      })
    })
  })

  describe('Loading States', () => {
    it('should show loading spinner during authentication', async () => {
      // Mock a delayed response
      mockSignIn.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({ user: { id: 'test' } }), 1000)))
      
      render(<AuthPage />)
      
      // Fill in credentials
      const emailInput = screen.getByPlaceholderText('correo@alumnos.ucn.cl')
      const passwordInput = screen.getByPlaceholderText('Contraseña')
      
      fireEvent.change(emailInput, { target: { value: 'test@alumnos.ucn.cl' } })
      fireEvent.change(passwordInput, { target: { value: 'password123' } })
      
      // Submit form
      fireEvent.click(screen.getByRole('button', { name: /iniciar sesión/i }))
      
      // Should show loading state
      await waitFor(() => {
        expect(screen.getByRole('button')).toBeDisabled()
      })
    })
  })
})