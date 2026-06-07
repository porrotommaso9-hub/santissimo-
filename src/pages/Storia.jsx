import { LOGO, BAR_PHOTO } from '../assets.js'
import PageHeader from '../components/PageHeader.jsx'
import Ticker from '../components/Ticker.jsx'
import Footer from '../components/Footer.jsx'

const TIMELINE = [
  { year:'2024', title:'L\'INIZIO', text:'Tutto nasce da un sogno semplice: aprire un posto dove la gente si senta davvero a casa. Un bancone, un caffè, e tanta voglia di fare le cose per bene.' },
  { year:'2025', title:'LA MUSICA ENTRA', text:'Le prime serate live, il DJ set del sabato. Il Santissimo smette di essere solo un bar e diventa un posto dove succedono cose.' },
  { year:'2026', title:'OGGI', text:'Il Baretto Santissimo è già un punto di riferimento a Santa Margherita. Ogni mattina apriamo con lo stesso spirito del primo giorno.' },
]

export default function Storia() {
  return (
    <div style={{ background: '#0A0608', minHeight: '100vh' }}>
      <PageHeader label="CHI SIAMO" title="LA STORIA" sub="Da un sogno semplice a un posto che vale la pena." />

      {/* Foto bar */}
      <div style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
        <img src={BAR_PHOTO} alt="Il Baretto Santissimo" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', filter: 'brightness(0.5) saturate(0.7)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, #0A0608 100%)' }} />
      </div>

      <section style={{ padding: '3rem 22px', background: 'linear-gradient(135deg,#1A0509,#2A0812 50%,#0A0608)', borderBottom: '1px solid #1A1A1A' }}>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.8rem,8vw,3rem)', lineHeight: 1.0, letterSpacing: '-0.025em', marginBottom: '1.5rem' }}>UN BARETTO.<br /><span style={{ color: '#E8D5A3' }}>UN\'ANIMA.</span></h2>
          <p style={{ fontFamily: 'Georgia,serif', fontSize: '1.05rem', lineHeight: 1.9, color: 'rgba(240,237,230,.7)', marginBottom: '1.2rem' }}>Il Baretto Santissimo non nasce da un business plan. Nasce da una passione — per il caffè, per la musica, per la gente.</p>
          <p style={{ fontFamily: 'Georgia,serif', fontSize: '1.05rem', lineHeight: 1.9, color: 'rgba(240,237,230,.7)' }}>A Santa Margherita Ligure, tra il profumo del mare e quello del caffè, abbiamo costruito qualcosa che speriamo duri.</p>
        </div>
      </section>

      <section style={{ padding: '3rem 22px' }}>
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '2rem' }}>— TIMELINE</span>
        {TIMELINE.map(({ year, title, text }, i) => (
          <div key={year} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', marginBottom: '2.5rem', paddingBottom: '2.5rem', borderBottom: i < TIMELINE.length - 1 ? '1px solid #1A1A1A' : 'none' }}>
            <div>
              <div style={{ fontWeight: 900, fontSize: '1rem', color: '#8B1A2A', lineHeight: 1 }}>{year}</div>
            </div>
            <div>
              <h3 style={{ fontWeight: 900, fontSize: '0.9rem', letterSpacing: '0.08em', color: '#F0EDE6', marginBottom: '0.6rem' }}>{title}</h3>
              <p style={{ fontFamily: 'Georgia,serif', fontSize: '0.97rem', lineHeight: 1.85, color: 'rgba(240,237,230,.6)' }}>{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section style={{ padding: '3.5rem 22px', background: 'linear-gradient(135deg,#1A0509,#3D0A12 50%,#1A0509)', borderTop: '1px solid rgba(139,26,42,.3)' }}>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', right: 0, top: 0, fontSize: '5rem', color: 'rgba(139,26,42,.15)', fontWeight: 900, lineHeight: 1 }}>♪</div>
          <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: 'rgba(196,169,107,.6)', display: 'block', marginBottom: '0.8rem' }}>— IL PATRON</span>
          <h2 style={{ fontWeight: 900, fontSize: 'clamp(2rem,9vw,3.5rem)', lineHeight: .95, letterSpacing: '-0.03em', marginBottom: '1.2rem' }}>
            SAYF<br /><span style={{ color: '#E8D5A3', fontSize: 'clamp(1rem,4vw,1.5rem)', letterSpacing: '0.05em' }}>CANTANTE · PATRON</span>
          </h2>
          <p style={{ fontFamily: 'Georgia,serif', fontSize: '1rem', lineHeight: 1.85, color: 'rgba(240,237,230,.65)', marginBottom: '1rem' }}>Sayf non è solo il volto del Santissimo — è l'anima. Cantante, sognatore, e patron per passione.</p>
          <p style={{ fontFamily: 'Georgia,serif', fontStyle: 'italic', fontSize: '1rem', lineHeight: 1.85, color: 'rgba(240,237,230,.5)', borderLeft: '2px solid #8B1A2A', paddingLeft: '1rem' }}>
            "Volevo un posto dove la gente potesse sentirsi a casa — con una buona musica in sottofondo e un caffè come si deve."
          </p>
        </div>
      </section>

      <section style={{ padding: '3rem 22px', borderTop: '1px solid #1A1A1A' }}>
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '2rem' }}>— I NOSTRI VALORI</span>
        {[
          { icon:'☕', title:'QUALITÀ', text:'Ogni caffè è preparato con cura. Nessuna fretta, nessun compromesso.' },
          { icon:'♪', title:'MUSICA', text:'La colonna sonora del posto è curata come un drink. Perché conta.' },
          { icon:'🤝', title:'COMUNITÀ', text:'Il Santissimo è parte di Santa Margherita. Siamo parte del quartiere.' },
          { icon:'🌊', title:'LIGURIA', text:'Prodotti locali, stagionali, onesti. Come vuole la tradizione ligure.' },
        ].map(({ icon, title, text }) => (
          <div key={title} style={{ display: 'flex', gap: 16, marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid #141414' }}>
            <div style={{ fontSize: '1.8rem', flexShrink: 0, width: 42, textAlign: 'center' }}>{icon}</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: '0.8rem', letterSpacing: '0.1em', color: '#F0EDE6', marginBottom: 6 }}>{title}</div>
              <p style={{ fontFamily: 'Georgia,serif', fontSize: '0.9rem', lineHeight: 1.75, color: 'rgba(240,237,230,.55)' }}>{text}</p>
            </div>
          </div>
        ))}
      </section>

      <Ticker />
      <Footer />
    </div>
  )
}
