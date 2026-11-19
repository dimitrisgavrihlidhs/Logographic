import { useState } from 'react'
import { supabase, Order, Profile } from './supabase'
import { useLive } from './useOrders'
import OrderCard from './OrderCard'
export default function Admin() {
  const [orders, setOrders] = useState<Order[]>([])
  const [crew, setCrew] = useState<Profile[]>([])
  const [view, setView] = useState('pending')
  async function reload() {
    const { data } = await supabase.from('orders').select('*').order('starts_at')
    setOrders(data ?? [])
    const p = await supabase.from('profiles').select('*').order('reputation', { ascending: false })
    setCrew(p.data ?? [])
  }
  useLive(reload)
  const review = async (id: number, ok: boolean) => { await supabase.rpc('review_order', { o: id, approve: ok }); reload() }
  const name = (id: string | null) => crew.find(c => c.id === id)?.full_name ?? '—'
  const list = orders.filter(o => o.status === view)
  return (
    <section>
      <div className="seg">{[['pending','Νέες'],['open','Ανοιχτές'],['assigned','Ανατέθηκαν'],['rejected','Απορρίφθηκαν']].map(([k,l]) =>
        <button key={k} className={view === k ? 'on' : ''} onClick={() => setView(k)}>{l} <small>{orders.filter(o => o.status === k).length}</small></button>)}</div>
      {list.length === 0 && <p className="empty">Τίποτα εδώ ακόμα.</p>}
      {list.map(o => <OrderCard key={o.id} o={o}>
        <span className="client">{o.customer_name} {o.customer_phone}</span>
        {view === 'pending' && <><button className="gold" onClick={() => review(o.id, true)}>Αποδοχή</button>
          <button className="ghost" onClick={() => review(o.id, false)}>Απόρριψη</button></>}
        {view === 'assigned' && <span className="tag">→ {name(o.assigned_to)}</span>}
      </OrderCard>)}
      <h3 className="sub">Συνεργάτες</h3>
      <ul className="crew">{crew.filter(c => c.role === 'crew').map(c =>
        <li key={c.id}><span>{c.full_name}</span><span>{c.skill}</span><b>★ {c.reputation}</b></li>)}</ul>
    </section>
  )
}
