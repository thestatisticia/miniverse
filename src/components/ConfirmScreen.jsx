import { useEffect, useState } from 'react'

export default function ConfirmScreen({ amount, recipient, onDismiss }) {
  const [count, setCount] = useState(5)

  useEffect(() => {
    const id = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) { clearInterval(id); onDismiss?.(); return 0 }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [onDismiss])

  const r = 50
  const circ = 2 * Math.PI * r
  const dash = (count / 5) * circ

  return (
    <div
      className="page-enter"
      style={{
        position: 'fixed',
        inset: 0,
        maxWidth: '480px',
        margin: '0 auto',
        background: 'linear-gradient(160deg, #1A0329 0%, #0e021a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 999,
        padding: '40px 24px',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Animated countdown ring */}
      <div style={{ position: 'relative', marginBottom: '36px' }}>
        {/* Pulse rings */}
        <div style={{
          position: 'absolute', inset: '-24px', borderRadius: '50%',
          border: '1.5px solid rgba(252,255,82,0.12)',
          animation: 'pulseRing 2.2s ease-out infinite',
        }} />
        <div style={{
          position: 'absolute', inset: '-12px', borderRadius: '50%',
          border: '1.5px solid rgba(252,255,82,0.2)',
          animation: 'pulseRing 2.2s ease-out 0.6s infinite',
        }} />

        {/* SVG ring */}
        <svg width="130" height="130" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="65" cy="65" r={r}
            fill="rgba(252,255,82,0.06)"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="3"
          />
          <circle cx="65" cy="65" r={r}
            fill="none"
            stroke="#FCFF52"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dash}
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>

        {/* Checkmark */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none"
            stroke="#FCFF52" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
            style={{ animation: 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both' }}>
            <polyline points="20,6 9,17 4,12" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h2 style={{ color: 'white', fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>
        Payment Sent! 🎉
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', marginBottom: '32px', textAlign: 'center' }}>
        Your transaction was confirmed on Celo
      </p>

      {/* Details card */}
      <div style={{
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: '22px',
        padding: '22px 24px',
        width: '100%',
        marginBottom: '28px',
      }}>
        <Row label="Amount" value={<><span style={{ color: 'white', fontWeight: '800', fontSize: '20px' }}>{amount}</span> <span style={{ color: '#FCFF52', fontWeight: '600' }}>cUSD</span></>} />
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '14px 0' }} />
        <Row label="To" value={<span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontFamily: 'monospace' }}>{recipient}</span>} />
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '14px 0' }} />
        <Row label="Network" value={<span style={{ color: '#FCFF52', fontSize: '13px', fontWeight: '500' }}>Celo Mainnet</span>} />
      </div>

      <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '13px' }}>
        Closing in {count}s…
      </p>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px' }}>{label}</span>
      <span>{value}</span>
    </div>
  )
}
