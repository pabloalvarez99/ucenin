'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { ERROR_MESSAGES } from '@/lib/constants'

export default function ProfilePage() {
  const [username, setUsername] = useState('')
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  const [isChecking, setIsChecking] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user, profile, createProfile, updateProfile, checkUsernameAvailable } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push('/auth')
      return
    }

    if (profile) {
      setUsername(profile.username)
    }
  }, [user, profile, router])

  const checkAvailability = useCallback(async (usernameToCheck: string) => {
    if (!usernameToCheck.trim() || usernameToCheck === profile?.username) {
      setIsAvailable(null)
      return
    }

    if (usernameToCheck.length < 3) {
      setIsAvailable(false)
      return
    }

    setIsChecking(true)
    try {
      const available = await checkUsernameAvailable(usernameToCheck)
      setIsAvailable(available)
    } catch (error) {
      console.error('Error checking username:', error)
      setIsAvailable(false)
    } finally {
      setIsChecking(false)
    }
  }, [profile?.username, checkUsernameAvailable])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (username) {
        checkAvailability(username)
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [username, profile?.username, checkAvailability])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!username.trim()) {
      setError(ERROR_MESSAGES.profile.usernameRequired)
      return
    }

    if (username.length < 3) {
      setError(ERROR_MESSAGES.profile.usernameTooShort)
      return
    }

    if (username !== profile?.username && isAvailable === false) {
      setError('Este username no está disponible')
      return
    }

    setLoading(true)
    setError('')

    try {
      if (profile) {
        await updateProfile(username)
      } else {
        await createProfile(username)
      }
      router.push('/chat')
    } catch (error: unknown) {
      console.error('Profile error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
      if (errorMessage.includes('duplicate key')) {
        setError(ERROR_MESSAGES.profile.usernameTaken)
      } else {
        setError(errorMessage || 'Error al guardar el perfil')
      }
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {profile ? 'Actualizar Perfil' : 'Configurar Perfil'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Elige tu nombre de usuario para Ucenin
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <div className="relative">
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="tu_username"
                value={username}
                onChange={(e) => {
                  const value = e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '')
                  setUsername(value)
                  setError('')
                }}
                minLength={3}
                maxLength={20}
              />
              
              {isChecking && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
                </div>
              )}
              
              {!isChecking && username && username !== profile?.username && isAvailable !== null && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  {isAvailable ? (
                    <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              )}
            </div>
            
            <p className="mt-2 text-xs text-gray-500">
              Solo letras minúsculas, números y guiones bajos. Mínimo 3 caracteres.
            </p>
            
            {!isChecking && username && username !== profile?.username && isAvailable !== null && (
              <p className={`mt-1 text-sm ${isAvailable ? 'text-green-600' : 'text-red-600'}`}>
                {isAvailable ? 'Username disponible' : 'Username no disponible'}
              </p>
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
              disabled={loading || isChecking || (username !== profile?.username && isAvailable === false)}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                profile ? 'Actualizar Perfil' : 'Crear Perfil'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}