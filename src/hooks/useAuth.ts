'use client'

import { createClient } from '@/utils/supabase/client'
import { AuthState } from '@/types/auth'
import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useCallback } from 'react'
import { validateUCNEmail } from '@/lib/auth'

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    profile: null,
    loading: true,
  })
  const supabase = createClient()
  const router = useRouter()

  const fetchProfile = useCallback(async (user: User) => {
    if (!user?.id) {
      console.warn('Cannot fetch profile: user ID is missing')
      return null
    }

    try {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error)
        return null
      }

      return profile
    } catch (error) {
      console.error('Error fetching profile:', error)
      return null
    }
  }, [supabase])

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser()
        
        if (error) {
          console.error('Error getting user:', error)
          setAuthState({ user: null, profile: null, loading: false })
          return
        }

        if (user) {
          console.log('User found:', user.email)
          const profile = await fetchProfile(user)
          setAuthState({ user, profile, loading: false })
        } else {
          console.log('No user found')
          setAuthState({ user: null, profile: null, loading: false })
        }
      } catch (error) {
        console.error('Exception in getUser:', error)
        setAuthState({ user: null, profile: null, loading: false })
      }
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user?.email)
        try {
          if (session?.user) {
            const profile = await fetchProfile(session.user)
            setAuthState({ user: session.user, profile, loading: false })
          } else {
            setAuthState({ user: null, profile: null, loading: false })
          }
        } catch (error) {
          console.error('Error in auth state change:', error)
          setAuthState({ user: null, profile: null, loading: false })
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [fetchProfile, supabase.auth])

  const signUp = async (email: string, password: string) => {
    console.log('Attempting signup with email:', email)
    
    if (!validateUCNEmail(email)) {
      throw new Error('Solo se permiten correos @alumnos.ucn.cl')
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          // Esto ayuda con el manejo de confirmación de email
          emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined
        }
      })

      if (error) {
        console.error('Signup error:', error)
        throw error
      }
      
      console.log('Signup successful:', data)
      
      // Si el usuario necesita confirmar email
      if (!data.user?.email_confirmed_at && data.user) {
        console.log('User created but email confirmation required')
        // Aún consideramos esto como éxito, pero informamos al usuario
      }
      
      return data
    } catch (error) {
      console.error('Exception in signUp:', error)
      throw error
    }
  }

  const signIn = async (email: string, password: string) => {
    console.log('Attempting login with email:', email)
    
    if (!validateUCNEmail(email)) {
      throw new Error('Solo se permiten correos @alumnos.ucn.cl')
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.error('Login error:', error)
        throw error
      }
      
      console.log('Login successful:', data)
      return data
    } catch (error) {
      console.error('Exception in signIn:', error)
      throw error
    }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    router.push('/')
  }

  const createProfile = async (username: string) => {
    if (!authState.user) throw new Error('Usuario no autenticado')
    
    if (!username?.trim()) {
      throw new Error('Username es requerido')
    }
    
    const trimmedUsername = username.trim().toLowerCase()
    
    if (trimmedUsername.length < 3) {
      throw new Error('Username debe tener al menos 3 caracteres')
    }
    
    if (trimmedUsername.length > 20) {
      throw new Error('Username no puede tener más de 20 caracteres')
    }
    
    if (!/^[a-z0-9_]+$/.test(trimmedUsername)) {
      throw new Error('Username solo puede contener letras minúsculas, números y guiones bajos')
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .insert({ id: authState.user.id, username: trimmedUsername })
        .select()
        .single()

      if (error) {
        if (error.code === '23505') {
          throw new Error('Este username ya está en uso')
        }
        throw error
      }

      setAuthState(prev => ({ ...prev, profile: data }))
      return data
    } catch (error) {
      console.error('Error creating profile:', error)
      throw error instanceof Error ? error : new Error('Error al crear el perfil')
    }
  }

  const updateProfile = async (username: string) => {
    if (!authState.user) throw new Error('Usuario no autenticado')
    
    if (!username?.trim()) {
      throw new Error('Username es requerido')
    }
    
    const trimmedUsername = username.trim().toLowerCase()
    
    if (trimmedUsername.length < 3) {
      throw new Error('Username debe tener al menos 3 caracteres')
    }
    
    if (trimmedUsername.length > 20) {
      throw new Error('Username no puede tener más de 20 caracteres')
    }
    
    if (!/^[a-z0-9_]+$/.test(trimmedUsername)) {
      throw new Error('Username solo puede contener letras minúsculas, números y guiones bajos')
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({ username: trimmedUsername })
        .eq('id', authState.user.id)
        .select()
        .single()

      if (error) {
        if (error.code === '23505') {
          throw new Error('Este username ya está en uso')
        }
        throw error
      }

      setAuthState(prev => ({ ...prev, profile: data }))
      return data
    } catch (error) {
      console.error('Error updating profile:', error)
      throw error instanceof Error ? error : new Error('Error al actualizar el perfil')
    }
  }

  const checkUsernameAvailable = async (username: string) => {
    if (!username?.trim()) {
      throw new Error('Username es requerido')
    }
    
    if (username.trim().length < 3) {
      throw new Error('Username debe tener al menos 3 caracteres')
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('username')
        .eq('username', username.trim().toLowerCase())
        .maybeSingle()

      if (error) throw error
      return !data
    } catch (error) {
      console.error('Error checking username availability:', error)
      throw error instanceof Error ? error : new Error('Error verificando disponibilidad del username')
    }
  }

  return {
    ...authState,
    signUp,
    signIn,
    signOut,
    createProfile,
    updateProfile,
    checkUsernameAvailable,
  }
}