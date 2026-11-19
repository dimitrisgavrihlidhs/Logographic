import { createClient } from '@supabase/supabase-js'
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
export type Order = {
  id: number; customer_name: string; customer_email: string | null; customer_phone: string | null
  shoot_type: string; needs: 'photo' | 'video'; location: string | null
  starts_at: string; ends_at: string; price: number | null; notes: string | null
  status: string; released_at: string | null; assigned_to: string | null
}
export type Profile = { id: string; full_name: string; role: 'admin' | 'crew'; skill: string; reputation: number }
export const fmt = (s: string) => new Date(s).toLocaleString('el-GR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
