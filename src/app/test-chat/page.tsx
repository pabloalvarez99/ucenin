'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useMessages } from '@/hooks/useMessages'
import { useRouter } from 'next/navigation'

export default function TestChatPage() {
  const [testMessage, setTestMessage] = useState('Hello from test!')
  const [logs, setLogs] = useState<string[]>([])
  const { user, profile, loading: authLoading } = useAuth()
  const { messages, loading: messagesLoading, error: messagesError, sendMessage } = useMessages()
  const router = useRouter()

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString()
    setLogs(prev => [...prev, `[${timestamp}] ${message}`])
    console.log(`[Chat Test] ${message}`)
  }

  useEffect(() => {
    addLog('Chat test component mounted')
    
    if (!authLoading) {
      if (!user) {
        addLog('❌ No user found - redirecting to auth')
        router.push('/auth')
        return
      }
      
      if (!profile) {
        addLog('❌ No profile found - redirecting to profile setup')
        router.push('/profile')
        return
      }
      
      addLog(`✅ User authenticated: ${user.email}`)
      addLog(`✅ Profile found: @${profile.username}`)
    }
  }, [user, profile, authLoading, router])

  useEffect(() => {
    if (messagesLoading) {
      addLog('⏳ Loading messages...')
    } else if (messagesError) {
      addLog(`❌ Messages error: ${messagesError}`)
    } else {
      addLog(`✅ Messages loaded: ${messages.length} messages`)
    }
  }, [messages, messagesLoading, messagesError])

  const handleSendMessage = async () => {
    if (!testMessage.trim()) {
      addLog('❌ Empty message')
      return
    }

    try {
      addLog(`⏳ Sending message: "${testMessage}"`)
      await sendMessage(testMessage)
      addLog('✅ Message sent successfully')
      setTestMessage('')
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error'
      addLog(`❌ Error sending message: ${errorMsg}`)
      console.error('Send message error:', error)
    }
  }

  const testRealtimeConnection = async () => {
    addLog('🔧 Testing realtime connection...')
    
    try {
      // Enviar un mensaje de test
      const testMsg = `Test realtime ${Date.now()}`
      await sendMessage(testMsg)
      addLog('✅ Test message sent - check if it appears in real-time')
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error'
      addLog(`❌ Realtime test failed: ${errorMsg}`)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p>Loading authentication...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">Not authenticated</p>
          <button
            onClick={() => router.push('/auth')}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Go to Auth
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold mb-4">💬 Chat Test Page</h1>
          
          {/* Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-3 bg-gray-50 rounded">
              <h3 className="font-semibold text-sm">Auth Status</h3>
              <p className="text-xs mt-1">
                User: {user ? '✅' : '❌'} | Profile: {profile ? '✅' : '❌'}
              </p>
              {profile && <p className="text-xs">@{profile.username}</p>}
            </div>
            
            <div className="p-3 bg-gray-50 rounded">
              <h3 className="font-semibold text-sm">Messages Status</h3>
              <p className="text-xs mt-1">
                Loading: {messagesLoading ? '✅' : '❌'} | 
                Error: {messagesError ? '❌' : '✅'}
              </p>
              <p className="text-xs">Count: {messages.length}</p>
            </div>
            
            <div className="p-3 bg-gray-50 rounded">
              <h3 className="font-semibold text-sm">Actions</h3>
              <div className="space-y-2 mt-2">
                <button
                  onClick={testRealtimeConnection}
                  className="text-xs bg-blue-600 text-white px-2 py-1 rounded w-full"
                >
                  Test Realtime
                </button>
                <button
                  onClick={() => router.push('/chat')}
                  className="text-xs bg-green-600 text-white px-2 py-1 rounded w-full"
                >
                  Go to Chat
                </button>
              </div>
            </div>
          </div>

          {/* Send Message Test */}
          <div className="border rounded p-4 mb-6">
            <h3 className="font-semibold mb-3">Send Message Test</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={testMessage}
                onChange={(e) => setTestMessage(e.target.value)}
                className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Type test message..."
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
              >
                Send
              </button>
            </div>
          </div>

          {/* Messages Display */}
          <div className="border rounded p-4 mb-6">
            <h3 className="font-semibold mb-3">Recent Messages ({messages.length})</h3>
            <div className="max-h-40 overflow-y-auto space-y-2">
              {messages.length === 0 ? (
                <p className="text-gray-500 text-sm">No messages yet</p>
              ) : (
                messages.slice(-10).map((message) => (
                  <div key={message.id} className="text-sm border-b pb-2">
                    <div className="flex justify-between items-start">
                      <span className="font-medium">@{message.profile?.username || 'Unknown'}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(message.created_at).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="mt-1">{message.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Logs */}
          <div className="border rounded p-4">
            <h3 className="font-semibold mb-3">Debug Logs</h3>
            <div className="bg-black text-green-400 text-xs p-3 rounded font-mono max-h-60 overflow-y-auto">
              {logs.map((log, index) => (
                <div key={index}>{log}</div>
              ))}
              {logs.length === 0 && <div>No logs yet...</div>}
            </div>
            <button
              onClick={() => setLogs([])}
              className="mt-2 text-xs bg-red-600 text-white px-2 py-1 rounded"
            >
              Clear Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}