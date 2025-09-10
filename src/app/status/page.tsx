'use client'

import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/utils/supabase/client'

interface SystemStatus {
  server: 'online' | 'offline'
  database: 'connected' | 'disconnected' | 'error'
  tables: {
    profiles: boolean
    messages: boolean
  }
  auth: 'working' | 'error'
  realtime: 'connected' | 'disconnected' | 'error'
}

export default function StatusPage() {
  const [status, setStatus] = useState<SystemStatus>({
    server: 'online',
    database: 'disconnected',
    tables: { profiles: false, messages: false },
    auth: 'error',
    realtime: 'disconnected'
  })
  const [loading, setLoading] = useState(true)
  const [logs, setLogs] = useState<string[]>([])

  const addLog = useCallback((message: string) => {
    const timestamp = new Date().toLocaleTimeString()
    setLogs(prev => [...prev, `[${timestamp}] ${message}`])
  }, [])

  const checkSystemStatus = useCallback(async () => {
    setLoading(true)
    addLog('🔄 Iniciando verificación del sistema...')

    const supabase = createClient()
    const newStatus = { ...status }

    try {
      // Check database connection
      addLog('🔍 Verificando conexión con base de datos...')
      const { error: dbError } = await supabase.from('profiles').select('count').limit(1)
      
      if (dbError) {
        newStatus.database = 'error'
        addLog(`❌ Error de conexión: ${dbError.message}`)
        
        if (dbError.message.includes('relation "profiles" does not exist')) {
          addLog('⚠️  PROBLEMA CRÍTICO: Tablas no existen. ¡Ejecuta el SQL schema!')
        }
      } else {
        newStatus.database = 'connected'
        newStatus.tables.profiles = true
        addLog('✅ Conexión con base de datos exitosa')
      }

      // Check messages table
      addLog('🔍 Verificando tabla messages...')
      const { error: msgError } = await supabase.from('messages').select('count').limit(1)
      
      if (!msgError) {
        newStatus.tables.messages = true
        addLog('✅ Tabla messages verificada')
      } else {
        addLog(`❌ Error en tabla messages: ${msgError.message}`)
      }

      // Check auth system
      addLog('🔍 Verificando sistema de autenticación...')
      const { data: authData, error: authError } = await supabase.auth.getUser()
      
      if (!authError) {
        newStatus.auth = 'working'
        addLog('✅ Sistema de autenticación funcionando')
        
        if (authData.user) {
          addLog(`👤 Usuario actual: ${authData.user.email}`)
        } else {
          addLog('👤 No hay usuario autenticado (normal)')
        }
      } else {
        addLog(`❌ Error de autenticación: ${authError.message}`)
      }

      // Check realtime
      addLog('🔍 Verificando conexión realtime...')
      const channel = supabase
        .channel('status-test')
        .on('presence', { event: 'sync' }, () => {
          newStatus.realtime = 'connected'
          addLog('✅ Realtime conectado')
        })
        .subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            newStatus.realtime = 'connected'
            addLog('✅ Realtime subscription activa')
          }
        })

      // Wait a bit for realtime to connect
      setTimeout(() => {
        supabase.removeChannel(channel)
      }, 3000)

    } catch (error) {
      addLog(`❌ Error general: ${error instanceof Error ? error.message : 'Error desconocido'}`)
    }

    setStatus(newStatus)
    setLoading(false)
    addLog('🏁 Verificación completada')
  }, [addLog, status])

  useEffect(() => {
    checkSystemStatus()
  }, [checkSystemStatus])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
      case 'connected':
      case 'working':
        return '🟢'
      case 'offline':
      case 'disconnected':
      case 'error':
        return '🔴'
      default:
        return '🟡'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
      case 'connected':
      case 'working':
        return 'text-green-600 bg-green-50'
      case 'offline':
      case 'disconnected':
      case 'error':
        return 'text-red-600 bg-red-50'
      default:
        return 'text-yellow-600 bg-yellow-50'
    }
  }

  const allSystemsGo = 
    status.database === 'connected' &&
    status.tables.profiles &&
    status.tables.messages &&
    status.auth === 'working'

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              📊 Estado del Sistema Ucenin
            </h1>
            <p className="text-gray-600">Verificación en tiempo real del estado de todos los componentes</p>
          </div>

          {/* Estado General */}
          <div className={`rounded-xl p-6 mb-8 border-2 ${
            allSystemsGo ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
          }`}>
            <div className="text-center">
              <div className="text-4xl mb-2">
                {allSystemsGo ? '🟢' : '🔴'}
              </div>
              <h2 className={`text-2xl font-bold ${
                allSystemsGo ? 'text-green-800' : 'text-red-800'
              }`}>
                {allSystemsGo ? '✅ SISTEMA OPERATIVO' : '❌ REQUIERE ATENCIÓN'}
              </h2>
              <p className={`mt-2 ${
                allSystemsGo ? 'text-green-700' : 'text-red-700'
              }`}>
                {allSystemsGo 
                  ? 'Todos los componentes están funcionando correctamente'
                  : 'Hay componentes que requieren configuración'
                }
              </p>
            </div>
          </div>

          {/* Estado Detallado */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Servidor */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">🖥️ Servidor</h3>
              <div className={`p-3 rounded-lg ${getStatusColor(status.server)}`}>
                <div className="flex items-center justify-between">
                  <span>Estado del servidor</span>
                  <span>{getStatusIcon(status.server)} {status.server}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                URL: http://localhost:3007
              </p>
            </div>

            {/* Base de Datos */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">🗄️ Base de Datos</h3>
              <div className={`p-3 rounded-lg mb-2 ${getStatusColor(status.database)}`}>
                <div className="flex items-center justify-between">
                  <span>Conexión Supabase</span>
                  <span>{getStatusIcon(status.database)} {status.database}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className={`text-sm p-2 rounded ${status.tables.profiles ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}>
                  {status.tables.profiles ? '✅' : '❌'} Tabla profiles
                </div>
                <div className={`text-sm p-2 rounded ${status.tables.messages ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}>
                  {status.tables.messages ? '✅' : '❌'} Tabla messages
                </div>
              </div>
            </div>

            {/* Autenticación */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">🔐 Autenticación</h3>
              <div className={`p-3 rounded-lg ${getStatusColor(status.auth)}`}>
                <div className="flex items-center justify-between">
                  <span>Sistema Auth</span>
                  <span>{getStatusIcon(status.auth)} {status.auth}</span>
                </div>
              </div>
            </div>

            {/* Real-time */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">🔄 Real-time</h3>
              <div className={`p-3 rounded-lg ${getStatusColor(status.realtime)}`}>
                <div className="flex items-center justify-between">
                  <span>Conexión WebSocket</span>
                  <span>{getStatusIcon(status.realtime)} {status.realtime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Acciones */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold mb-4">🚀 Acciones Rápidas</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                onClick={checkSystemStatus}
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? '🔄 Verificando...' : '🔄 Verificar'}
              </button>
              <a
                href="/auto-test"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-center"
              >
                🧪 Auto-Tests
              </a>
              <a
                href="/debug"
                className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 text-center"
              >
                🔧 Debug
              </a>
              <a
                href="https://supabase.com/dashboard/project/vtrqgvavbuuaemrrglpf"
                target="_blank"
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 text-center"
              >
                🗄️ Supabase
              </a>
            </div>
          </div>

          {/* Logs */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">📝 Logs del Sistema</h3>
            <div className="bg-black text-green-400 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
              {logs.map((log, index) => (
                <div key={index} className="mb-1">{log}</div>
              ))}
              {logs.length === 0 && (
                <div className="text-gray-500">No hay logs aún...</div>
              )}
            </div>
          </div>

          {/* Problemas Comunes */}
          {!allSystemsGo && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mt-8">
              <h3 className="text-lg font-semibold text-red-800 mb-4">⚠️ Solución de Problemas</h3>
              <div className="space-y-3 text-red-700">
                {!status.tables.profiles && (
                  <div className="p-3 bg-red-100 rounded">
                    <strong>❌ Tabla profiles no existe:</strong>
                    <br />
                    Ve a <a href="https://supabase.com/dashboard/project/vtrqgvavbuuaemrrglpf" className="underline" target="_blank">Supabase Dashboard</a> → SQL Editor → Ejecuta el archivo supabase-schema.sql
                  </div>
                )}
                {!status.tables.messages && (
                  <div className="p-3 bg-red-100 rounded">
                    <strong>❌ Tabla messages no existe:</strong>
                    <br />
                    Ejecuta el SQL schema completo en Supabase
                  </div>
                )}
                {status.database === 'error' && (
                  <div className="p-3 bg-red-100 rounded">
                    <strong>❌ Error de conexión:</strong>
                    <br />
                    Verifica las variables de entorno NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="text-center mt-8 space-x-4">
            <a href="/dashboard" className="text-indigo-600 hover:underline">
              ← Dashboard
            </a>
            <a href="/test-auth" className="text-indigo-600 hover:underline">
              Test Auth
            </a>
            <a href="/chat" className="text-indigo-600 hover:underline">
              Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}