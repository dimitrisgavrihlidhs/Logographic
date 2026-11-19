import { useEffect, useState } from 'react'
import { supabase } from './supabase'
type Slot = { id: number; starts_at: string; ends_at: string }
export default function Calendar({ me }: { me: string }) {
  const [slots, setSlots] = useState<Slot[]>([])
  const [day, setDay] = useState(''); const [from, setFrom] = useState('09:00'); const [to, setTo] = useState('23:00')
  async function reload() {
    const { data } = await supabase.from('availability').select('*').eq('crew_id', me).gte('ends_at', new Date().toISOString()).order('starts_at')
    setSlots(data ?? [])
  }
  useEffect(() => { reload() }, [])
  async function add(e: React.FormEvent) {
    e.preventDefault()
    await supabase.from('availability').insert({ crew_id: me, starts_at: new Date(`${day}T${from}`).toISOString(), ends_at: new Date(`${day}T${to}`).toISOString() })
    reload()
  }
  const del = async (id: number) => { await supabase.from('availability').delete().eq('id', id); reload() }
  const t = (s: string) => new Date(s).toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' })
  return (
    <section>
      <form className="slotform" onSubmit={add}>
        <label>Ημέρα<input type="date" value={day} onChange={e => setDay(e.target.value)} required /></label>
        <label>Από<input type="time" value={from} onChange={e => setFrom(e.target.value)} /></label>
        <label>Έως<input type="time" value={to} onChange={e => setTo(e.target.value)} /></label>
        <button className="gold">Προσθήκη</button>
      </form>
      {slots.length === 0 && <p className="empty">Πρόσθεσε πότε είσαι διαθέσιμος για να βλέπεις δουλειές.</p>}
      <ul className="slots">{slots.map(s => <li key={s.id}>
        <span>{new Date(s.starts_at).toLocaleDateString('el-GR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
        <b>{t(s.starts_at)}–{t(s.ends_at)}</b><button className="ghost" onClick={() => del(s.id)}>×</button></li>)}</ul>
    </section>
  )
}
