import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Ticker from '../components/Ticker.jsx'
import Footer from '../components/Footer.jsx'

const MENU = [
  { cat:'Caffetteria', emoji:'☕', color:'#C4A96B', items:[
    ['Espresso','Miscela artigianale ligure','1.20 €'],
    ['Caffè macchiato','Caldo o freddo','1.40 €'],
    ['Cappuccino','Latte vaporizzato al momento','1.80 €'],
    ['Macchiato freddo','Estivo, ghiacciato','2.00 €'],
    ['Caffè Santissimo','Scorza d\'arancia e cardamomo','2.50 €'],
    ['Tè e infusi','Selezione stagionale','1.80 €'],
  ]},
  { cat:'Colazione', emoji:'🥐', color:'#E8D5A3', items:[
    ['Cornetto','Vuoto, marmellata o crema','1.30 €'],
    ['Cornetto integrale','Miele millefiori','1.40 €'],
    ['Brioche al pistacchio','Farcita, forno quotidiano','2.00 €'],
    ['Toast della casa','Prosciutto cotto, provola, pomodoro','3.50 €'],
    ['Focaccia genovese','Olio EVO, sale grosso','1.50 €'],
    ['Focaccia al formaggio','Forno al momento','2.50 €'],
  ]},
  { cat:'Aperitivo', emoji:'🍹', color:'#A82035', items:[
    ['Spritz Santissimo','Aperol, Prosecco DOC, olive','5.00 €'],
    ['Negroni','Gin, Campari, Vermouth rosso','6.00 €'],
    ['Bellini','Prosecco e pesca bianca','5.50 €'],
    ['Hugo','Prosecco, sambuco, menta','5.00 €'],
    ['Analcolico del giorno','Frutta di stagione','4.00 €'],
    ['Birra artigianale','Rotazione settimanale','5.50 €'],
  ]},
  { cat:'Tavola Fredda', emoji:'🥗', color:'#7EB89A', items:[
    ['Tagliere ligure','Salumi DOP, focaccia, olive','12.00 €'],
    ['Bruschette miste','Pomodoro, acciughe, pesto','8.00 €'],
    ['Insalata di mare','Gamberi, calamari, limone','14.00 €'],
    ['Acciughe del Cantabrico','Con burro e pane di segale','9.00 €'],
    ['Pesto trofie','Pesto genovese DOP','10.00 €'],
    ['Piatto del giorno','Chiedi al bancone','—'],
  ]},
]

export default function Menu() {
  const [active, setActive] = useState(0)

  return (
    <div style={{ background: '#0A0608', minHeight: '100vh' }}>
      <PageHeader label="CARTA" title="MENU" sub="Colazione, caffè, aperitivo e tavola fredda." />

      <div style={{ display: 'flex', borderBottom: '1px solid #1A1A1A', position: 'sticky', top: 52, zIndex: 10, background: '#0A0608' }}>
        {MENU.map(({ cat, emoji, color }, i) => (
          <button key={cat} onClick={() => setActive(i)} style={{ flex: 1, padding: '14px 4px', background: 'none', border: 'none', borderBottom: active === i ? `3px solid ${color}` : '3px solid transparent', cursor: 'pointer', transition: 'all .2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: '1.2rem' }}>{emoji}</span>
            <span style={{ fontWeight: 900, fontSize: '0.45rem', letterSpacing: '0.12em', color: active === i ? color : 'rgba(240,237,230,.3)', transition: 'color .2s' }}>{cat.toUpperCase()}</span>
          </button>
        ))}
      </div>

      <div>
        {MENU[active].items.map(([name, desc, price], i) => (
          <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px', borderBottom: '1px solid #141414', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,.015)' }}>
            <div>
              <div style={{ fontWeight: 900, fontSize: '0.9rem', letterSpacing: '0.04em', color: '#F0EDE6', marginBottom: 3 }}>{name.toUpperCase()}</div>
              <div style={{ fontFamily: 'Georgia,serif', fontStyle: 'italic', fontSize: '0.78rem', color: 'rgba(240,237,230,.38)' }}>{desc}</div>
            </div>
            <div style={{ fontWeight: 900, fontSize: '1rem', color: MENU[active].color, marginLeft: 12, flexShrink: 0 }}>{price}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: '2rem 22px', borderTop: '1px solid #1A1A1A' }}>
        <p style={{ fontFamily: 'Georgia,serif', fontStyle: 'italic', fontSize: '0.82rem', color: 'rgba(240,237,230,.35)', lineHeight: 1.7 }}>
          * Prodotti freschi ogni mattina. Allergeni disponibili su richiesta.
        </p>
      </div>

      <Ticker />
      <Footer />
    </div>
  )
}
