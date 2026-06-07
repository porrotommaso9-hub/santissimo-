import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase.js'
import PageHeader from '../components/PageHeader.jsx'
import Ticker from '../components/Ticker.jsx'
import Footer from '../components/Footer.jsx'

const STATIC = [
  { id:1, day:'24', month:'MAG', title:'Live Acustico', description:'Una serata intima tra musica e parole', time:'21:00', tag:'LIVE', hot:true },
  { id:2, day:'01', month:'GIU', title:'Aperitivo in Musica', description:'DJ set + cocktail della casa', time:'18:30', tag:'DJ SET', hot:false },
  { id:3, day:'15', month:'GIU', title:'Serata Speciale', description:'Ospite a sorpresa al Santissimo', time:'20:00', tag:'SPECIAL', hot:true },
  { id:4, day:'28', month:'GIU', title:"Serata d'Estate", description:"Aperitivo all'aperto, tavolini in strada", time:'19:00', tag:'ESTATE', hot:false },
]

const TAG_COLORS = { LIVE:'#8B1A2A', 'DJ SET':'#6B3A8B', SPECIAL:'#8B6A1A', ESTATE:'#1A6B4A' }

export default function Eventi() {
  const [eventi, setEventi] = useState(STATIC)
  const [filter, setFilter] = useState('TUTTI')

  useEffect(() => {
    supabase.from('eventi').select('*').order('data', { ascending: true })
      .then(({ data, error }) => { if (!error && data?.length) setEventi(data) })
      .catch(() => {})
  }, [])

  const tags = ['TUTTI', ...new Set(eventi.map(e => e.tag))]
  const filtered = filter === 'TUTTI' ? eventi : eventi.filter(e => e.tag === filter)

  return (
    <div style={{ background: '#0A0608', minHeight: '100vh' }}>
      <PageHeader label="IN PROGRAMMA" title="EVENTI" sub="Serate live, aperitivi, ospiti speciali." />

      <div style={{ padding: '1.5rem 22px', display: 'flex', gap: 10, flexWrap: 'wrap', borderBottom: '1px solid #1A1A1A' }}>
        {tags.map(tag => (
          <button key={tag} onClick={() => setFilter(tag)} style={{ background: filter === tag ? '#8B1A2A' : 'transparent', border: '1px solid', borderColor: filter === tag ? '#8B1A2A' : 'rgba(139,26,42,.35)', color: filter === tag ? '#E8D5A3' : '#C4A96B', fontWeight: 900, fontSize: '0.55rem', letterSpacing: '0.2em', padding: '6px 14px', cursor: 'pointer', textTransform: 'uppercase', transition: 'all .2s' }}>{tag}</button>
        ))}
      </div>

      {filtered.map(({ id, day, month, title, description, time, tag, hot }) => (
        <div key={id} style={{ display: 'grid', gridTemplateColumns: '62px 1fr auto', borderBottom: '1px solid #141414', background: hot ? 'rgba(139,26,42,.07)' : 'transparent' }}>
          <div style={{ borderRight: '2px solid #8B1A2A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 0' }}>
            <span style={{ fontWeight: 900, fontSize: '1.7rem', color: '#E8D5A3', lineHeight: 1 }}>{day}</span>
            <span style={{ fontWeight: 900, fontSize: '0.5rem', letterSpacing: '0.2em', color: '#8B1A2A' }}>{month}</span>
          </div>
          <div style={{ padding: '18px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 900, fontSize: '0.82rem', color: '#F0EDE6' }}>{title.toUpperCase()}</span>
              {hot && <span style={{ fontSize: '0.45rem', background: '#8B1A2A', color: '#E8D5A3', fontWeight: 900, letterSpacing: '0.15em', padding: '2px 6px' }}>HOT</span>}
            </div>
            <div style={{ fontFamily: 'Georgia,serif', fontStyle: 'italic', fontSize: '0.75rem', color: 'rgba(240,237,230,.4)', marginBottom: 4 }}>{description}</div>
            <div style={{ fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.15em', color: '#C4A96B' }}>ORE {time}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 12px' }}>
            <div style={{ background: TAG_COLORS[tag] || '#8B1A2A', padding: '4px 8px', fontWeight: 900, fontSize: '0.45rem', letterSpacing: '0.15em', color: '#E8D5A3' }}>{tag}</div>
          </div>
        </div>
      ))}

      <div style={{ padding: '3rem 22px', background: 'linear-gradient(180deg,#0A0608,#1A0509)', borderTop: '1px solid #1A1A1A' }}>
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '0.6rem' }}>— RIMANI AGGIORNATO</span>
        <h3 style={{ fontWeight: 900, fontSize: 'clamp(1.4rem,6vw,2rem)', letterSpacing: '-0.02em', marginBottom: '1rem' }}>NON PERDERE<br /><span style={{ color: '#E8D5A3' }}>NESSUNA SERATA.</span></h3>
        <div style={{ display: 'flex', gap: 10 }}>
          <input type="email" placeholder="La tua email" style={{ flex: 1, background: 'rgba(255,255,255,.05)', border: '1px solid rgba(139,26,42,.4)', color: '#F0EDE6', fontFamily: 'Georgia,serif', fontSize: '0.88rem', padding: '12px 16px', outline: 'none' }} />
          <button style={{ background: '#8B1A2A', border: 'none', color: '#E8D5A3', fontWeight: 900, fontSize: '0.62rem', letterSpacing: '0.2em', padding: '12px 18px', cursor: 'pointer', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>ISCRIVITI</button>
        </div>
      </div>

      <Ticker />
      <Footer />
    </div>
  )
}
