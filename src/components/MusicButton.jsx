import { useState, useEffect } from 'react'

// Sostituisci l'URL con il link diretto alla canzone di Sayf
const TRACK_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'

export default function MusicButton() {
  const [playing, setPlaying] = useState(false)
  const [audio] = useState(() => {
    const a = new Audio(TRACK_URL)
    a.loop = true
    a.volume = 0.35
    return a
  })

  const toggle = () => {
    if (playing) { audio.pause(); setPlaying(false) }
    else { audio.play().catch(() => {}); setPlaying(true) }
  }

  useEffect(() => () => { audio.pause() }, [audio])

  return (
    <button onClick={toggle} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: playing ? 'rgba(139,26,42,0.6)' : 'rgba(255,255,255,0.08)',
      border: `1px solid ${playing ? 'rgba(139,26,42,0.8)' : 'rgba(196,169,107,0.3)'}`,
      borderRadius: 40, padding: '5px 14px', cursor: 'pointer', transition: 'all 0.3s',
    }}>
      <style>{`
        @keyframes bar1 { from{height:3px} to{height:12px} }
        @keyframes bar2 { from{height:8px} to{height:4px} }
        @keyframes bar3 { from{height:5px} to{height:10px} }
      `}</style>
      <span style={{ fontSize: '0.7rem' }}>{playing ? '⏸' : '▶'}</span>
      <span style={{ fontWeight: 700, fontSize: '0.58rem', letterSpacing: '0.2em', color: playing ? '#E8D5A3' : '#C4A96B' }}>
        {playing ? 'PAUSA' : 'MUSICA'}
      </span>
      {playing && (
        <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 12 }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ width: 2, background: '#E8D5A3', borderRadius: 1, animation: `bar${i} ${0.4 + i * 0.15}s ease-in-out infinite alternate` }} />
          ))}
        </div>
      )}
    </button>
  )
}
