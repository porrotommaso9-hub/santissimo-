import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LOGO, BAR_PHOTO } from '../assets.js'
import Ticker from '../components/Ticker.jsx'
import Footer from '../components/Footer.jsx'
import MusicButton from '../components/MusicButton.jsx'

const useScrollY = () => {
  const [y, setY] = useState(0)
  useEffect(() => {
    const fn = () => setY(window.scrollY)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return y
}

export default function Home() {
  const scrollY = useScrollY()
  const navigate = useNavigate()
  const logoScale = Math.max(0.75, 1 - scrollY / 600)
  const logoOp = Math.max(0, 1 - scrollY / 300)

  return (
    <div style={{ background: '#0A0608' }}>
      <style>{`
        @keyframes glow  { from{opacity:.6;transform:scale(.96)} to{opacity:1;transform:scale(1.04)} }
        @keyframes pulse { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.3)} }
        @keyframes ring1 { from{transform:translate(-50%,-50%) scale(.97);opacity:.6} to{transform:translate(-50%,-50%) scale(1.03);opacity:1} }
        @keyframes ring2 { from{transform:translate(-50%,-50%) scale(1.02);opacity:.4} to{transform:translate(-50%,-50%) scale(.98);opacity:.7} }
        @keyframes ring3 { from{transform:translate(-50%,-50%) scale(.99);opacity:.2} to{transform:translate(-50%,-50%) scale(1.01);opacity:.5} }
      `}</style>

      {/* ── HERO ── */}
      <section style={{ minHeight: '95vh', position: 'relative', overflow: 'visible', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 0 1.2rem', background: '#0A0608' }}>

        {/* Foto bar in background */}
        <img src={BAR_PHOTO} alt="Il Baretto Santissimo" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', filter: 'brightness(0.35) saturate(0.8)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,6,8,0.3) 0%, rgba(92,15,26,0.45) 40%, rgba(10,6,8,0.92) 100%)' }} />

        {/* Anelli animati */}
        {[1,2,3].map(i => (
          <div key={i} style={{ position: 'absolute', width: `${160+i*90}px`, height: `${160+i*90}px`, borderRadius: '50%', border: `1px solid rgba(139,26,42,${0.35-i*0.08})`, top: '28%', left: '50%', transform: 'translate(-50%,-50%)', animation: `ring${i} ${3+i}s ease-in-out infinite alternate` }} />
        ))}

        {/* Logo parallax */}
        <div style={{ position: 'absolute', top: '8%', left: '50%', transform: `translateX(-50%) scale(${logoScale})`, opacity: logoOp, transformOrigin: 'top center', zIndex: 2 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', inset: -20, borderRadius: '50%', background: 'radial-gradient(circle,rgba(139,26,42,.55) 0%,transparent 70%)', animation: 'glow 2.5s ease-in-out infinite alternate' }} />
            <img src={LOGO} alt="Il Baretto Santissimo" style={{ width: 'min(190px,50vw)', display: 'block', position: 'relative', filter: 'drop-shadow(0 4px 32px rgba(139,26,42,.8))' }} />
          </div>
        </div>

        {/* Testo hero */}
        <div style={{ position: 'relative', zIndex: 5, padding: '0 22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.2rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(139,26,42,.25)', border: '1px solid rgba(139,26,42,.5)', borderRadius: 40, padding: '5px 14px' }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#A82035', animation: 'pulse 1.5s ease-in-out infinite' }} />
              <span style={{ fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.28em', color: '#C4A96B' }}>S. MARGHERITA LIGURE</span>
            </div>
            <MusicButton />
          </div>

          <h1 style={{ fontWeight: 900, lineHeight: 0.92, marginBottom: '1.4rem', letterSpacing: '-0.03em' }}>
            <span style={{ display: 'block', fontSize: 'clamp(3rem,14vw,6rem)', color: '#F0EDE6' }}>IL</span>
            <span style={{ display: 'block', fontSize: 'clamp(3rem,14vw,6rem)', color: '#F0EDE6' }}>BARETTO</span>
            <span style={{ display: 'block', fontSize: 'clamp(3.5rem,16vw,7rem)', color: '#E8D5A3', letterSpacing: '-0.04em' }}>CHE</span>
            <span style={{ display: 'block', fontSize: 'clamp(3rem,13vw,5.5rem)', color: 'transparent', WebkitTextStroke: '1.5px #8B1A2A' }}>RIMANE.</span>
          </h1>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button onClick={() => navigate('/menu')} style={{ background: '#8B1A2A', border: 'none', color: '#E8D5A3', fontWeight: 900, fontSize: '0.68rem', letterSpacing: '0.22em', padding: '13px 22px', cursor: 'pointer', textTransform: 'uppercase' }}>ESPLORA →</button>
            <button onClick={() => navigate('/eventi')} style={{ background: 'transparent', border: '1px solid rgba(196,169,107,.4)', color: '#C4A96B', fontWeight: 700, fontSize: '0.62rem', letterSpacing: '0.18em', padding: '12px 18px', cursor: 'pointer', textTransform: 'uppercase' }}>EVENTI</button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '0.7rem', fontWeight: 900, fontSize: 'clamp(1.3rem,6.5vw,2.6rem)', letterSpacing: '0.25em', color: 'transparent', WebkitTextStroke: '1px rgba(139,26,42,.2)', userSelect: 'none', pointerEvents: 'none' }}>SANTISSIMO</div>
        </div>
      </section>

      <Ticker />

      {/* ── ABOUT ── */}
      <section style={{ padding: '4.5rem 22px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -60, top: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle,rgba(139,26,42,.12) 0%,transparent 70%)' }} />
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '0.7rem' }}>— IL BARETTO</span>
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,9vw,3.2rem)', lineHeight: 1.0, letterSpacing: '-0.025em', marginBottom: '1.5rem' }}>
          UN POSTO<br /><span style={{ color: '#E8D5A3' }}>DIVERSO</span><br />DA TUTTI.
        </h2>
        <p style={{ fontFamily: 'Georgia,serif', fontSize: '1rem', lineHeight: 1.88, color: 'rgba(240,237,230,.62)', marginBottom: '1rem' }}>
          Un angolo di Liguria dove ogni mattina odora di caffè appena macinato e buona musica. Un locale che sa chi è, caldo, autentico, inconfondibile.
        </p>
        <p style={{ fontFamily: 'Georgia,serif', fontSize: '1rem', lineHeight: 1.88, color: 'rgba(240,237,230,.62)', marginBottom: '2rem' }}>
          Vieni per il cornetto. Resta per tutto il resto.
        </p>
        <button onClick={() => navigate('/storia')} style={{ background: 'transparent', border: '1px solid rgba(139,26,42,.5)', color: '#C4A96B', fontWeight: 700, fontSize: '0.62rem', letterSpacing: '0.22em', padding: '11px 20px', cursor: 'pointer', textTransform: 'uppercase' }}>LA NOSTRA STORIA →</button>
      </section>

      {/* ── MUSICA ── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '4rem 22px', background: 'linear-gradient(135deg,#1A0509 0%,#3D0A12 50%,#1A0509 100%)', borderTop: '1px solid rgba(139,26,42,.3)' }}>
        <div style={{ position: 'absolute', right: -10, top: '50%', transform: 'translateY(-50%)', fontSize: '11rem', lineHeight: 1, color: 'rgba(139,26,42,.15)', fontWeight: 900, userSelect: 'none' }}>♪</div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: 'rgba(196,169,107,.6)', display: 'block', marginBottom: '0.8rem' }}>— LIVE · MUSICA</span>
          <h2 style={{ fontWeight: 900, fontSize: 'clamp(2.2rem,10vw,4rem)', lineHeight: .95, letterSpacing: '-0.03em', marginBottom: '1.2rem' }}>LA MUSICA<br /><span style={{ color: '#E8D5A3' }}>È DI CASA.</span></h2>
          <p style={{ fontFamily: 'Georgia,serif', fontSize: '1rem', lineHeight: 1.85, color: 'rgba(240,237,230,.65)', marginBottom: '1.8rem' }}>Serate live, aperitivi con DJ set, e la voce di Sayf che ogni tanto riempie la stanza.</p>
          <button onClick={() => navigate('/eventi')} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', border: '2px solid #E8D5A3', color: '#E8D5A3', fontWeight: 900, fontSize: '0.68rem', letterSpacing: '0.25em', padding: '12px 22px', cursor: 'pointer', textTransform: 'uppercase' }}>VEDI EVENTI ↓</button>
        </div>
      </section>

      {/* ── EVENTI PREVIEW ── */}
      <section style={{ background: '#0A0608', borderTop: '1px solid #1A1A1A' }}>
        <div style={{ padding: '3rem 22px 1.5rem' }}>
          <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A' }}>— IN PROGRAMMA</span>
          <h2 style={{ fontWeight: 900, fontSize: 'clamp(2.2rem,10vw,3.8rem)', letterSpacing: '-0.03em', lineHeight: 1, marginTop: '0.4rem' }}>EVENTI</h2>
        </div>
        {[
          { day:'24', month:'MAG', title:'Live Acustico', sub:'Serata intima · ore 21:00', hot:true },
          { day:'01', month:'GIU', title:'Aperitivo in Musica', sub:'DJ set + cocktail · ore 18:30', hot:false },
          { day:'15', month:'GIU', title:'Serata Speciale', sub:'Ospite a sorpresa · ore 20:00', hot:true },
        ].map(({ day, month, title, sub, hot }, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '62px 1fr', borderBottom: '1px solid #141414', background: hot ? 'rgba(139,26,42,.07)' : 'transparent' }}>
            <div style={{ borderRight: '2px solid #8B1A2A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 0' }}>
              <span style={{ fontWeight: 900, fontSize: '1.7rem', color: '#E8D5A3', lineHeight: 1 }}>{day}</span>
              <span style={{ fontWeight: 900, fontSize: '0.5rem', letterSpacing: '0.2em', color: '#8B1A2A' }}>{month}</span>
            </div>
            <div style={{ padding: '18px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontWeight: 900, fontSize: '0.82rem', color: '#F0EDE6' }}>{title.toUpperCase()}</span>
                {hot && <span style={{ fontSize: '0.45rem', background: '#8B1A2A', color: '#E8D5A3', fontWeight: 900, letterSpacing: '0.15em', padding: '2px 6px' }}>HOT</span>}
              </div>
              <div style={{ fontFamily: 'Georgia,serif', fontStyle: 'italic', fontSize: '0.75rem', color: 'rgba(240,237,230,.4)' }}>{sub}</div>
            </div>
          </div>
        ))}
        <div style={{ padding: '1.5rem 22px' }}>
          <button onClick={() => navigate('/eventi')} style={{ background: 'transparent', border: '1px solid rgba(139,26,42,.5)', color: '#C4A96B', fontWeight: 700, fontSize: '0.62rem', letterSpacing: '0.22em', padding: '11px 20px', cursor: 'pointer', textTransform: 'uppercase' }}>TUTTI GLI EVENTI →</button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
