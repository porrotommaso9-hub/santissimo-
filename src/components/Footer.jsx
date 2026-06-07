import { Link } from 'react-router-dom'
import { LOGO } from '../assets.js'

export default function Footer() {
  return (
    <footer style={{ background: '#0D090B', borderTop: '2px solid #8B1A2A', padding: '3rem 22px 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem' }}>
        <div>
          <img src={LOGO} alt="Santissimo" style={{ width: 50, marginBottom: '0.8rem' }} />
          <p style={{ fontWeight: 900, fontSize: '0.7rem', letterSpacing: '0.15em', color: '#C4A96B' }}>IL BARETTO SANTISSIMO</p>
          <p style={{ fontFamily: 'Georgia,serif', fontSize: '0.82rem', color: 'rgba(240,237,230,0.4)', marginTop: 4 }}>Santa Margherita Ligure</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[['/', 'HOME'], ['/menu', 'MENU'], ['/eventi', 'EVENTI'], ['/storia', 'STORIA'], ['/info', 'INFO']].map(([to, label]) => (
            <Link key={to} to={to} style={{ fontWeight: 700, fontSize: '0.58rem', letterSpacing: '0.22em', color: '#C4A96B', textDecoration: 'none' }}>{label}</Link>
          ))}
        </div>
        <div>
          <p style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.3em', color: '#8B1A2A', marginBottom: '0.6rem' }}>CONTATTI</p>
          <p style={{ fontFamily: 'Georgia,serif', fontSize: '0.88rem', color: 'rgba(240,237,230,0.55)', lineHeight: 1.9 }}>
            +39 000 000 0000<br />
            info@santissimo.it<br />
            @barettosantissimo
          </p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1A1A1A', paddingTop: '1.2rem', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.62rem', color: 'rgba(240,237,230,0.2)', letterSpacing: '0.06em' }}>© 2026 Il Baretto Santissimo</span>
        <span style={{ fontSize: '0.62rem', color: 'rgba(240,237,230,0.2)' }}>Santa Margherita Ligure</span>
      </div>
    </footer>
  )
}
