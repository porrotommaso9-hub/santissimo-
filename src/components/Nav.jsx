import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LOGO } from '../assets.js'

const LINKS = [
  { to: '/menu', label: 'MENU' },
  { to: '/eventi', label: 'EVENTI' },
  { to: '/storia', label: 'STORIA' },
  { to: '/info', label: 'INFO' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
        height: 52, display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '0 20px',
        background: scrolled || !isHome ? 'rgba(10,6,8,0.97)' : 'transparent',
        borderBottom: scrolled || !isHome ? '1px solid rgba(139,26,42,0.4)' : 'none',
        backdropFilter: scrolled || !isHome ? 'blur(16px)' : 'none',
        transition: 'all 0.4s',
      }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src={LOGO} alt="logo" style={{ width: 28, height: 28, opacity: 0.9 }} />
          <span style={{ fontWeight: 900, fontSize: '0.72rem', letterSpacing: '0.18em', color: '#E8D5A3' }}>SANTISSIMO</span>
        </Link>
        <div style={{ display: 'flex', gap: 18 }}>
          {LINKS.map(({ to, label }) => (
            <Link key={to} to={to} style={{
              fontWeight: 700, fontSize: '0.58rem', letterSpacing: '0.22em',
              color: location.pathname === to ? '#E8D5A3' : '#C4A96B',
              textDecoration: 'none', padding: '4px 0',
              borderBottom: location.pathname === to ? '1px solid #8B1A2A' : 'none',
            }}>{label}</Link>
          ))}
        </div>
      </nav>
      {!isHome && <div style={{ height: 52 }} />}
    </>
  )
}
