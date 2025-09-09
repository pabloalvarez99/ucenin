import { User } from '@supabase/supabase-js'

export interface Profile {
  id: string
  username: string
  created_at: string
  updated_at: string
}

export interface AuthState {
  user: User | null
  profile: Profile | null
  loading: boolean
}

export interface MessageProfile {
  username: string
}

export interface Message {
  id: string
  user_id: string
  content: string
  created_at: string
  profile?: MessageProfile
}