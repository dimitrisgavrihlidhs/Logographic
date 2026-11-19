import { useEffect } from 'react'
import { supabase } from './supabase'
// refresh on any order change + every 30s (so 1-hour and reputation delays unlock on time)
export function useLive(reload: () => void) {
  useEffect(() => {
    reload()
    const ch = supabase.channel('orders').on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => {
      reload()
      if ('vibrate' in navigator) navigator.vibrate(120)
    }).subscribe()
    const t = setInterval(reload, 30000)
    return () => { supabase.removeChannel(ch); clearInterval(t) }
  }, [])
}
