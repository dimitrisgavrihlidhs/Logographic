import { Order, fmt } from './supabase'
export default function OrderCard({ o, children }: { o: Order; children?: React.ReactNode }) {
  return (
    <article className="card">
      <div className="kicker">{o.shoot_type} · {o.needs === 'video' ? 'Βίντεο' : 'Φωτογραφία'}</div>
      <h2>{fmt(o.starts_at)}</h2>
      <p className="meta">έως {new Date(o.ends_at).toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' })}{o.location && ` · ${o.location}`}</p>
      {o.price != null && <p className="price">€{o.price}</p>}
      {o.notes && <p className="notes">{o.notes}</p>}
      {children && <div className="actions">{children}</div>}
    </article>
  )
}
