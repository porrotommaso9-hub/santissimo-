import PageHeader from '../components/PageHeader.jsx'
import Ticker from '../components/Ticker.jsx'
import Footer from '../components/Footer.jsx'

const ORARI = [
  ['Lunedì','7:00 – 14:00'],
  ['Martedì','7:00 – 22:00'],
  ['Mercoledì','7:00 – 22:00'],
  ['Giovedì','7:00 – 22:00'],
  ['Venerdì','7:00 – 22:00'],
  ['Sabato','8:00 – 24:00'],
  ['Domenica','9:00 – 20:00'],
]

export default function Info() {
  const oggi = new Date().toLocaleDateString('it-IT', { weekday: 'long' })

  return (
    <div style={{ background: '#0A0608', minHeight: '100vh' }}>
      <PageHeader label="CONTATTI" title="INFO" sub="Tutto quello che ti serve per trovarci." />

      <section style={{ padding: '3rem 22px', borderBottom: '1px solid #1A1A1A' }}>
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '1.2rem' }}>— ORARI</span>
        {ORARI.map(([g, o]) => {
          const isToday = oggi.toLowerCase() === g.toLowerCase()
          return (
            <div key={g} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0', borderBottom: '1px solid #141414' }}>
              <span style={{ fontWeight: isToday ? 900 : 700, fontSize: '0.88rem', color: isToday ? '#E8D5A3' : 'rgba(240,237,230,.55)', letterSpacing: '0.04em' }}>
                {g.toUpperCase()}
                {isToday && <span style={{ fontSize: '0.45rem', background: '#8B1A2A', color: '#E8D5A3', fontWeight: 900, letterSpacing: '0.15em', padding: '2px 6px', marginLeft: 8 }}>OGGI</span>}
              </span>
              <span style={{ fontFamily: 'Georgia,serif', fontSize: '0.9rem', color: isToday ? '#C4A96B' : 'rgba(240,237,230,.4)' }}>{o}</span>
            </div>
          )
        })}
      </section>

      <section style={{ padding: '3rem 22px', borderBottom: '1px solid #1A1A1A' }}>
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '1.2rem' }}>— DOVE SIAMO</span>
        <h3 style={{ fontWeight: 900, fontSize: 'clamp(1.4rem,6vw,2rem)', letterSpacing: '-0.02em', marginBottom: '0.8rem', color: '#F0EDE6' }}>VIA CAVOUR, 6<br /><span style={{ color: '#E8D5A3' }}>S. MARGHERITA LIGURE</span></h3>
        <p style={{ fontFamily: 'Georgia,serif', fontSize: '0.88rem', color: 'rgba(240,237,230,.5)', marginBottom: '1.5rem' }}>16038 — Genova, Liguria</p>
        <a href="https://maps.google.com/?q=Il+Baretto+Santissimo+Santa+Margherita+Ligure" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#8B1A2A', color: '#E8D5A3', fontWeight: 900, fontSize: '0.62rem', letterSpacing: '0.22em', padding: '11px 20px', cursor: 'pointer', textTransform: 'uppercase', textDecoration: 'none' }}>📍 APRI IN MAPS</a>
      </section>

      <section style={{ padding: '3rem 22px', borderBottom: '1px solid #1A1A1A' }}>
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '1.2rem' }}>— CONTATTACI</span>
        {[
          { l:'TELEFONO', v:'+39 000 000 0000', href:'tel:+390000000000' },
          { l:'EMAIL', v:'info@santissimo.it', href:'mailto:info@santissimo.it' },
          { l:'INSTAGRAM', v:'@barettosantissimo', href:'https://instagram.com/barettosantissimo' },
        ].map(({ l, v, href }) => (
          <div key={l} style={{ padding: '14px 0', borderBottom: '1px solid #141414' }}>
            <div style={{ fontWeight: 900, fontSize: '0.52rem', letterSpacing: '0.35em', color: '#8B1A2A', marginBottom: 4 }}>{l}</div>
            <a href={href} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'Georgia,serif', fontSize: '1rem', color: '#C4A96B', textDecoration: 'none' }}>{v}</a>
          </div>
        ))}
      </section>

      <section style={{ padding: '3rem 22px', background: 'linear-gradient(180deg,#0A0608,#1A0509)' }}>
        <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '0.8rem' }}>— PRENOTAZIONI</span>
        <h3 style={{ fontWeight: 900, fontSize: 'clamp(1.4rem,6vw,2rem)', letterSpacing: '-0.02em', marginBottom: '1rem' }}>VUOI PRENOTARE<br /><span style={{ color: '#E8D5A3' }}>UN TAVOLO?</span></h3>
        <p style={{ fontFamily: 'Georgia,serif', fontSize: '0.9rem', color: 'rgba(240,237,230,.55)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
          Per le serate eventi puoi prenotare il tuo posto via WhatsApp. I posti sono limitati.
        </p>
        <a href="https://wa.me/390000000000" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#1A6B1A', color: '#fff', fontWeight: 900, fontSize: '0.62rem', letterSpacing: '0.22em', padding: '13px 22px', textDecoration: 'none', textTransform: 'uppercase' }}>💬 WHATSAPP</a>
      </section>

      <Ticker />
      <Footer />
    </div>
  )
}
