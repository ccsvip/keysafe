import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://gqdtabkntozriqnrwlme.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

if (!supabaseAnonKey) {
  console.warn('⚠️ Supabase Anon Key 未配置，请在 .env 文件中设置 VITE_SUPABASE_ANON_KEY')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Credential = {
  id: string
  user_id: string
  name: string
  url?: string
  username?: string
  password?: string
  email?: string
  notes?: string
  tags?: string[]
  category?: string
  is_favorite: boolean
  created_at: string
  updated_at: string
}

export type NewCredential = Omit<Credential, 'id' | 'user_id' | 'created_at' | 'updated_at'>
