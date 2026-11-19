import { useState } from 'react'
import { supabase } from './supabase'
export default function Login() {
  const [mode, setMode] = useState<'in' | 'up'>('in')
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [name, setName] = useState('')
  const [err, setErr] = useState('')
  async function go(e: React.FormEvent) {
    e.preventDefault(); setErr('')
    const r = mode === 'in'
      ? await supabase.auth.signInWithPassword({ email, password: pw })
      : await supabase.auth.signUp({ email, password: pw, options: { data: { full_name: name } } })
    if (r.error) setErr(r.error.message)
  }
  return (
    <div className="login">
      <h1>Logographic<em>.</em></h1>
      <p className="lede">Κάθε στιγμή, στον σωστό φωτογράφο.</p>
      <form onSubmit={go}>
        {mode === 'up' && <input placeholder="Ονοματεπώνυμο" value={name} onChange={e => setName(e.target.value)} required />}
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Κωδικός" value={pw} onChange={e => setPw(e.target.value)} required minLength={6} />
        {err && <p className="err">{err}</p>}
        <button className="gold">{mode === 'in' ? 'Είσοδος' : 'Δημιουργία λογαριασμού'}</button>
      </form>
      <button className="ghost" onClick={() => setMode(mode === 'in' ? 'up' : 'in')}>
        {mode === 'in' ? 'Νέος συνεργάτης; Εγγραφή' : 'Έχω ήδη λογαριασμό'}
      </button>
    </div>
  )
}
