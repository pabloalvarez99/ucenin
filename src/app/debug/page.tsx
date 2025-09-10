'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'

export default function DebugPage() {
  const [status, setStatus] = useState<string>('Checking...')
  const [user, setUser] = useState<object | null>(null)
  const [connectionTest, setConnectionTest] = useState<string>('Testing...')
  
  useEffect(() => {
    const testConnection = async () => {
      try {
        const supabase = createClient()
        
        // Test connection
        const { error: testError } = await supabase
          .from('profiles')
          .select('count')
          .limit(1)
        
        if (testError) {
          setConnectionTest(`❌ Connection Error: ${testError.message}`)
        } else {
          setConnectionTest('✅ Supabase connection working')
        }
        
        // Check current user
        const { data: { user }, error: userError } = await supabase.auth.getUser()
        
        if (userError) {
          setStatus(`❌ Auth Error: ${userError.message}`)
        } else if (user) {
          setStatus('✅ User is logged in')
          setUser(user)
        } else {
          setStatus('❌ No user logged in')
        }
        
      } catch (error) {
        setStatus(`❌ General Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
        setConnectionTest('❌ Failed to test connection')
      }
    }

    testConnection()
  }, [])

  const testLogin = async () => {
    try {
      const supabase = createClient()
      setStatus('🔄 Testing login...')
      
      // Test with a dummy UCN email - this should fail but give us info
      const { data, error } = await supabase.auth.signInWithPassword({
        email: 'test@alumnos.ucn.cl',
        password: 'testpassword123'
      })
      
      if (error) {
        setStatus(`❌ Login failed (expected): ${error.message}`)
      } else {
        setStatus('✅ Login successful!')
        setUser(data.user)
      }
    } catch (error) {
      setStatus(`❌ Login error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  const testSignUp = async () => {
    try {
      const supabase = createClient()
      setStatus('🔄 Testing signup...')
      
      const testEmail = `test${Date.now()}@alumnos.ucn.cl`
      console.log('Attempting signup with:', testEmail)
      
      const { data, error } = await supabase.auth.signUp({
        email: testEmail,
        password: 'testpassword123'
      })
      
      console.log('Signup response:', { data, error })
      
      if (error) {
        setStatus(`❌ Signup failed: ${error.message}`)
        console.error('Detailed error:', error)
      } else {
        const userConfirmed = data.user?.email_confirmed_at ? 'confirmed' : 'pending confirmation'
        setStatus(`✅ Signup successful! Email: ${userConfirmed}`)
        setUser(data.user)
        
        // Check if user needs email confirmation
        if (!data.user?.email_confirmed_at) {
          setStatus(prev => prev + '\n⚠️ Note: User needs email confirmation')
        }
      }
    } catch (error) {
      setStatus(`❌ Signup error: ${error instanceof Error ? error.message : 'Unknown error'}`)
      console.error('Exception in signup:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">🔧 Debug Panel - Ucenin</h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded">
            <h2 className="font-semibold mb-2">Connection Status:</h2>
            <p className="font-mono text-sm">{connectionTest}</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded">
            <h2 className="font-semibold mb-2">Auth Status:</h2>
            <p className="font-mono text-sm">{status}</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded">
            <h2 className="font-semibold mb-2">Environment Variables:</h2>
            <p className="font-mono text-sm">
              SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Set' : '❌ Missing'}
            </p>
            <p className="font-mono text-sm">
              SUPABASE_ANON_KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing'}
            </p>
          </div>
          
          {user && (
            <div className="p-4 bg-green-50 rounded border border-green-200">
              <h2 className="font-semibold mb-2 text-green-800">Current User:</h2>
              <pre className="text-xs overflow-x-auto text-green-700">
                {JSON.stringify(user, null, 2)}
              </pre>
            </div>
          )}
          
          <div className="flex gap-4">
            <button
              onClick={testLogin}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Test Login
            </button>
            <button
              onClick={testSignUp}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Test Signup
            </button>
          </div>
          
          <div className="mt-6">
            <a 
              href="/auth" 
              className="text-blue-600 hover:text-blue-800 underline"
            >
              ← Back to Auth Page
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}