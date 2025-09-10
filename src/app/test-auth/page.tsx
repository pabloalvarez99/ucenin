'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'

export default function TestAuthPage() {
  const [email, setEmail] = useState('test@alumnos.ucn.cl')
  const [password, setPassword] = useState('password123')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const { signIn, signUp, signOut, user, profile, loading: authLoading } = useAuth()
  const router = useRouter()

  const handleSignUp = async () => {
    setLoading(true)
    setMessage('⏳ Registrando...')
    
    try {
      const result = await signUp(email, password)
      setMessage(`✅ Registro exitoso! User ID: ${result.user?.id}`)
      console.log('Signup result:', result)
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Error desconocido'
      setMessage(`❌ Error en registro: ${errorMsg}`)
      console.error('Signup error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignIn = async () => {
    setLoading(true)
    setMessage('⏳ Iniciando sesión...')
    
    try {
      const result = await signIn(email, password)
      setMessage(`✅ Login exitoso! User: ${result.user?.email}`)
      console.log('Login result:', result)
      
      // Redirigir después de 2 segundos
      setTimeout(() => {
        router.push('/chat')
      }, 2000)
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Error desconocido'
      setMessage(`❌ Error en login: ${errorMsg}`)
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      setMessage('✅ Sesión cerrada')
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Error desconocido'
      setMessage(`❌ Error cerrando sesión: ${errorMsg}`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">🧪 Test Auth</h1>
        
        {/* Estado actual */}
        <div className="mb-6 p-4 bg-gray-50 rounded">
          <h2 className="font-semibold mb-2">Estado actual:</h2>
          <p className="text-sm">
            <strong>Loading:</strong> {authLoading ? '✅' : '❌'}
          </p>
          <p className="text-sm">
            <strong>User:</strong> {user ? `✅ ${user.email}` : '❌ No user'}
          </p>
          <p className="text-sm">
            <strong>Profile:</strong> {profile ? `✅ @${profile.username}` : '❌ No profile'}
          </p>
        </div>

        {/* Formulario */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="correo@alumnos.ucn.cl"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Botones */}
          <div className="space-y-2">
            <button
              onClick={handleSignUp}
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? '⏳ Procesando...' : '📝 Registrarse'}
            </button>
            
            <button
              onClick={handleSignIn}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? '⏳ Procesando...' : '🔑 Iniciar Sesión'}
            </button>

            {user && (
              <button
                onClick={handleSignOut}
                className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
              >
                🚪 Cerrar Sesión
              </button>
            )}
          </div>

          {/* Mensaje */}
          {message && (
            <div className="p-3 bg-gray-100 rounded-md">
              <pre className="text-sm whitespace-pre-wrap">{message}</pre>
            </div>
          )}

          {/* Enlaces de navegación */}
          <div className="pt-4 text-center space-x-4">
            <a href="/debug" className="text-blue-600 hover:underline text-sm">
              🔧 Debug Page
            </a>
            <a href="/auth" className="text-blue-600 hover:underline text-sm">
              🏠 Auth Page
            </a>
            <a href="/chat" className="text-blue-600 hover:underline text-sm">
              💬 Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}