import './Ticker.css'

const TEXT = 'IL BARETTO SANTISSIMO · CAFFÈ · MUSICA · APERITIVO · SANTA MARGHERITA LIGURE · '

export default function Ticker() {
  return (
    <div style={{ background: '#8B1A2A', overflow: 'hidden', padding: '11px 0', borderTop: '1px solid #A82035' }}>
      <div className="ticker-track">
        {[...Array(6)].map((_, i) => (
          <span key={i} style={{ fontWeight: 900, fontSize: '0.65rem', letterSpacing: '0.32em', color: '#E8D5A3', marginRight: '2.5rem', whiteSpace: 'nowrap' }}>
            {TEXT}
          </span>
        ))}
      </div>
    </div>
  )
}
