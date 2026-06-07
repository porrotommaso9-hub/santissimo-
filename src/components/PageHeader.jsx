export default function PageHeader({ label, title, sub }) {
  return (
    <div style={{
      padding: '4rem 22px 3rem',
      borderBottom: '1px solid #1A1A1A',
      background: 'linear-gradient(180deg, #1A0509 0%, #0A0608 100%)',
    }}>
      <span style={{ fontWeight: 900, fontSize: '0.58rem', letterSpacing: '0.4em', color: '#8B1A2A', display: 'block', marginBottom: '0.6rem' }}>— {label}</span>
      <h1 style={{ fontWeight: 900, fontSize: 'clamp(2.4rem,10vw,4rem)', letterSpacing: '-0.03em', lineHeight: 1, color: '#F0EDE6', marginBottom: sub ? '1rem' : 0 }}>{title}</h1>
      {sub && <p style={{ fontFamily: 'Georgia,serif', fontSize: '1rem', color: 'rgba(240,237,230,0.55)', lineHeight: 1.7 }}>{sub}</p>}
    </div>
  )
}
