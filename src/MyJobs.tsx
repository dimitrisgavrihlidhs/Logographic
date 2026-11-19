import { useState } from 'react'
import { supabase, Order } from './supabase'
import { useLive } from './useOrders'
import OrderCard from './OrderCard'
export default function MyJobs({ me }: { me: string }) {
  const [jobs, setJobs] = useState<Order[]>([])
  async function reload() {
    const { data } = await supabase.from('orders').select('*').eq('assigned_to', me).order('starts_at'); setJobs(data ?? [])
  }
  useLive(reload)
  return <section>{jobs.length === 0 && <p className="empty">Δεν έχεις αναλάβει δουλειές ακόμα.</p>}
    {jobs.map(o => <OrderCard key={o.id} o={o}><span className="client">{o.customer_name} · {o.customer_phone}</span></OrderCard>)}</section>
}
