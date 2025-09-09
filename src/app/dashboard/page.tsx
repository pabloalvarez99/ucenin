'use client'

import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, profile, loading, signOut } = useAuth()
  const router = useRouter()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  const pages = [
    {
      title: '🏠 Landing Page',
      href: '/',
      description: 'Página principal de Ucenin'
    },
    {
      title: '🔑 Auth Page',
      href: '/auth',
      description: 'Login y registro de usuarios'
    },
    {
      title: '👤 Profile Setup',
      href: '/profile',
      description: 'Configuración del perfil de usuario'
    },
    {
      title: '💬 Chat',
      href: '/chat',
      description: 'Chat principal en tiempo real'
    },
    {
      title: '🔧 Debug',
      href: '/debug',
      description: 'Herramientas de debug para desarrolladores'
    },
    {
      title: '🧪 Test Auth',
      href: '/test-auth',
      description: 'Pruebas del sistema de autenticación'
    },
    {
      title: '💭 Test Chat',
      href: '/test-chat',
      description: 'Pruebas del sistema de chat'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">🎛️ Ucenin Dashboard</h1>
            <p className="text-gray-600">Panel de control y navegación</p>
          </div>

          {/* User Status */}
          {user && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-green-800">✅ Sesión Activa</h3>
                  <p className="text-green-700 text-sm">
                    Usuario: {user.email}
                    {profile && <span> | Username: @{profile.username}</span>}
                  </p>
                </div>
                <button
                  onClick={() => signOut()}
                  className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700"
                >
                  Cerrar Sesión
                </button>
              </div>
            </div>
          )}

          {!user && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4 mb-8">
              <div className="text-center">
                <h3 className="font-semibold text-yellow-800">⚠️ No hay sesión activa</h3>
                <p className="text-yellow-700 text-sm mb-3">
                  Necesitas iniciar sesión para acceder a todas las funcionalidades
                </p>
                <Link
                  href="/auth"
                  className="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700"
                >
                  Ir a Login
                </Link>
              </div>
            </div>
          )}

          {/* Navigation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group block p-6 bg-gray-50 rounded-xl hover:bg-indigo-50 hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-indigo-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-700 mb-2">
                  {page.title}
                </h3>
                <p className="text-gray-600 text-sm group-hover:text-indigo-600">
                  {page.description}
                </p>
                <div className="mt-3 flex items-center text-indigo-600 text-sm group-hover:text-indigo-700">
                  <span>Ir a la página</span>
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🚀 Acciones Rápidas</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                onClick={() => router.push('/test-auth')}
                className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
              >
                Test Auth
              </button>
              <button
                onClick={() => router.push('/test-chat')}
                className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors"
              >
                Test Chat
              </button>
              <button
                onClick={() => router.push('/debug')}
                className="bg-yellow-600 text-white px-4 py-2 rounded text-sm hover:bg-yellow-700 transition-colors"
              >
                Debug Info
              </button>
              <button
                onClick={() => window.location.reload()}
                className="bg-gray-600 text-white px-4 py-2 rounded text-sm hover:bg-gray-700 transition-colors"
              >
                Refresh Page
              </button>
            </div>
          </div>

          {/* Environment Info */}
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Ucenin v1.0 - Desarrollado para estudiantes UCN</p>
            <p className="mt-1">
              Environment: {process.env.NODE_ENV} | 
              Build: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}