'use client'

import { createClient } from '@/utils/supabase/client'
import { AuthState } from '@/types/auth'
import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { validateUCNEmail } from '@/lib/auth'

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    profile: null,
    loading: true,
  })
  const supabase = createClient()
  const router = useRouter()

  const fetchProfile = async (user: User) => {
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
  }

  useEffect(() => {
    const getUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser()
      
      if (error) {
        console.error('Error getting user:', error)
        setAuthState({ user: null, profile: null, loading: false })
        return
      }

      if (user) {
        const profile = await fetchProfile(user)
        setAuthState({ user, profile, loading: false })
      } else {
        setAuthState({ user: null, profile: null, loading: false })
      }
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          const profile = await fetchProfile(session.user)
          setAuthState({ user: session.user, profile, loading: false })
        } else {
          setAuthState({ user: null, profile: null, loading: false })
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email: string, password: string) => {
    if (!validateUCNEmail(email)) {
      throw new Error('Solo se permiten correos @alumnos.ucn.cl')
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) throw error
    return data
  }

  const signIn = async (email: string, password: string) => {
    if (!validateUCNEmail(email)) {
      throw new Error('Solo se permiten correos @alumnos.ucn.cl')
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
    return data
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    router.push('/')
  }

  const createProfile = async (username: string) => {
    if (!authState.user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('profiles')
      .insert({ id: authState.user.id, username })
      .select()
      .single()

    if (error) throw error

    setAuthState(prev => ({ ...prev, profile: data }))
    return data
  }

  const updateProfile = async (username: string) => {
    if (!authState.user) throw new Error('User not authenticated')

    const { data, error } = await supabase
      .from('profiles')
      .update({ username })
      .eq('id', authState.user.id)
      .select()
      .single()

    if (error) throw error

    setAuthState(prev => ({ ...prev, profile: data }))
    return data
  }

  const checkUsernameAvailable = async (username: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('username')
      .eq('username', username)
      .maybeSingle()

    if (error) throw error
    return !data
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