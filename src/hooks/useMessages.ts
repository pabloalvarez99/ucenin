'use client'

import { createClient } from '@/utils/supabase/client'
import { Message } from '@/types/auth'
import { useEffect, useState, useCallback } from 'react'
import { RealtimeChannel } from '@supabase/supabase-js'

export const useMessages = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('messages')
        .select(`
          *,
          profile:profiles(username)
        `)
        .order('created_at', { ascending: true })

      if (error) throw error

      const formattedMessages: Message[] = data.map((msg: {
        id: string
        user_id: string
        content: string
        created_at: string
        profile: { username: string } | null
      }) => ({
        id: msg.id,
        user_id: msg.user_id,
        content: msg.content,
        created_at: msg.created_at,
        profile: msg.profile || undefined
      }))

      setMessages(formattedMessages)
      setError(null)
    } catch (error) {
      console.error('Error fetching messages:', error)
      setError('Error al cargar mensajes')
    } finally {
      setLoading(false)
    }
  }, [supabase])

  const sendMessage = async (content: string) => {
    if (!content?.trim()) {
      throw new Error('El mensaje no puede estar vacío')
    }
    
    if (content.trim().length > 500) {
      throw new Error('El mensaje es demasiado largo (máximo 500 caracteres)')
    }

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Usuario no autenticado')

      const { error } = await supabase
        .from('messages')
        .insert({ content: content.trim(), user_id: user.id })

      if (error) throw error
    } catch (error) {
      console.error('Error sending message:', error)
      throw error instanceof Error ? error : new Error('Error al enviar el mensaje')
    }
  }

  useEffect(() => {
    fetchMessages()

    const channel: RealtimeChannel = supabase
      .channel('messages')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages' },
        async (payload) => {
          if (payload.eventType === 'INSERT') {
            try {
              const { data: profileData } = await supabase
                .from('profiles')
                .select('username')
                .eq('id', payload.new.user_id)
                .single()

              const newMessage: Message = {
                id: payload.new.id,
                user_id: payload.new.user_id,
                content: payload.new.content,
                created_at: payload.new.created_at,
                profile: profileData || undefined
              }

              setMessages(prev => {
                const exists = prev.some(msg => msg.id === newMessage.id)
                if (exists) return prev
                return [...prev, newMessage]
              })
            } catch (error) {
              console.error('Error handling real-time message:', error)
            }
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [fetchMessages, supabase])

  return {
    messages,
    loading,
    error,
    sendMessage,
    refetch: fetchMessages,
  }
}