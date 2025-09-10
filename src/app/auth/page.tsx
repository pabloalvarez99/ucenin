'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { getEmailError, getPasswordError } from '@/lib/auth'
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/lib/constants'

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { signIn, signUp } = useAuth()
  const router = useRouter()

  const validateForm = () => {
    const emailError = getEmailError(email)
    if (emailError) {
      setError(emailError)
      return false
    }

    const passwordError = getPasswordError(password)
    if (passwordError) {
      setError(passwordError)
      return false
    }

    if (mode === 'register' && password !== confirmPassword) {
      setError('Las contraseñas no coinciden')
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    setError('')

    try {
      if (mode === 'login') {
        const result = await signIn(email, password)
        console.log('Login result:', result)
        router.push('/chat')
      } else {
        const result = await signUp(email, password)
        console.log('Signup result:', result)
        
        // Verificar si el usuario necesita confirmar email
        if (result.user && !result.user.email_confirmed_at) {
          setError('✅ ' + SUCCESS_MESSAGES.auth.signupSuccess)
          setMode('login') // Cambiar a modo login
        } else {
          router.push('/profile')
        }
      }
    } catch (error: unknown) {
      console.error('Auth error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
      if (errorMessage.includes('Invalid login credentials')) {
        setError(ERROR_MESSAGES.auth.invalidCredentials + '. ¿Confirmaste tu correo?')
      } else if (errorMessage.includes('Email not confirmed')) {
        setError(ERROR_MESSAGES.auth.emailNotConfirmed)
      } else if (errorMessage.includes('User already registered')) {
        setError(ERROR_MESSAGES.auth.userExists + '. Intenta iniciar sesión.')
        setMode('login')
      } else if (errorMessage.includes('@alumnos.ucn.cl')) {
        setError(ERROR_MESSAGES.auth.invalidDomain)
      } else if (errorMessage.includes('Signup requires a valid password')) {
        setError(ERROR_MESSAGES.auth.weakPassword)
      } else {
        setError(errorMessage || 'Error de autenticación')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {mode === 'login' ? 'Iniciar Sesión' : 'Registrarse'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Plataforma de chat para estudiantes UCN
          </p>
          <p className="mt-1 text-center text-xs text-indigo-600 font-medium">
            Solo correos @alumnos.ucn.cl
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-t-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="correo@alumnos.ucn.cl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
                className={`appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm ${
                  mode === 'register' ? '' : 'rounded-b-md'
                }`}
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {mode === 'register' && (
              <div>
                <label htmlFor="confirmPassword" className="sr-only">
                  Confirmar Contraseña
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="appearance-none rounded-b-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="Confirmar Contraseña"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            )}
          </div>

          {error && (
            <div className="text-red-600 text-sm text-center bg-red-50 border border-red-200 rounded-md p-3">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                mode === 'login' ? 'Iniciar Sesión' : 'Registrarse'
              )}
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              className="text-indigo-600 hover:text-indigo-500 text-sm"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login')
                setError('')
              }}
            >
              {mode === 'login'
                ? '¿No tienes cuenta? Regístrate'
                : '¿Ya tienes cuenta? Inicia sesión'
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}