import { useEffect, useState } from 'react'
import { supabase, Profile } from './supabase'
import Login from './Login'
import Admin from './Admin'
import Inbox from './Inbox'
import MyJobs from './MyJobs'
import Calendar from './Calendar'

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState('main')

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setProfile(null); setReady(true); return }
    const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    setProfile(data); setReady(true)
  }
  useEffect(() => { load(); const { data } = supabase.auth.onAuthStateChange(() => load()); return () => data.subscription.unsubscribe() }, [])

  if (!ready) return <div className="splash">Logographic</div>
  if (!profile) return <Login />
  const tabs = profile.role === 'admin'
    ? [['main', 'Παραγγελίες']]
    : [['main', 'Εισερχόμενα'], ['jobs', 'Οι δουλειές μου'], ['cal', 'Διαθεσιμότητα']]

  return (
    <div className="shell">
      <header className="top">
        <span className="brand">Logographic<em>.</em></span>
        <span className="who">{profile.full_name} {profile.role === 'crew' && <b title="Φήμη">★ {profile.reputation}</b>}</span>
        <button className="ghost" onClick={() => supabase.auth.signOut()}>Έξοδος</button>
      </header>
      <main>
        {profile.role === 'admin' && <Admin />}
        {profile.role === 'crew' && tab === 'main' && <Inbox onChange={load} />}
        {profile.role === 'crew' && tab === 'jobs' && <MyJobs me={profile.id} />}
        {profile.role === 'crew' && tab === 'cal' && <Calendar me={profile.id} />}
      </main>
      {tabs.length > 1 && <nav className="tabs">{tabs.map(([k, l]) =>
        <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</nav>}
    </div>
  )
}
