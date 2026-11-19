import { useState } from 'react'
import { supabase, Order } from './supabase'
import { useLive } from './useOrders'
import OrderCard from './OrderCard'
export default function Inbox({ onChange }: { onChange: () => void }) {
  const [jobs, setJobs] = useState<Order[]>([]); const [msg, setMsg] = useState('')
  async function reload() { const { data } = await supabase.rpc('my_inbox'); setJobs(data ?? []) }
  useLive(reload)
  async function accept(id: number) {
    const { data } = await supabase.rpc('accept_job', { o: id })
    setMsg(data === 'ok' ? 'Η δουλειά είναι δική σου ✓' : 'Κάποιος την πήρε πρώτος.'); reload()
  }
  async function decline(id: number) {
    if (!confirm('Η απόρριψη μειώνει τη φήμη σου κατά 5. Συνέχεια;')) return
    await supabase.rpc('decline_job', { o: id }); reload(); onChange()
  }
  return (
    <section>
      {msg && <p className="toast" onAnimationEnd={() => setMsg('')}>{msg}</p>}
      {jobs.length === 0 && <p className="empty">Δεν υπάρχουν νέες δουλειές για σένα τώρα.<br/>Βεβαιώσου ότι η διαθεσιμότητά σου είναι ενημερωμένη.</p>}
      {jobs.map(o => <OrderCard key={o.id} o={o}>
        <button className="gold" onClick={() => accept(o.id)}>Αποδοχή</button>
        <button className="ghost" onClick={() => decline(o.id)}>Όχι</button>
      </OrderCard>)}
    </section>
  )
}
