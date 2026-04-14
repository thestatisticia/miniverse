import { useNavigate } from 'react-router-dom'

export default function PageHeader({ title, subtitle }) {
  const navigate = useNavigate()

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      padding: '52px 20px 20px',
    }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.13)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15,18 9,12 15,6" />
        </svg>
      </button>

      <div>
        <h1 style={{
          color: 'white',
          fontSize: '20px',
          fontWeight: '800',
          lineHeight: 1.2,
          fontFamily: 'Inter, sans-serif',
        }}>
          {title}
        </h1>
        {subtitle && (
          <p style={{
            color: 'rgba(255,255,255,0.4)',
            fontSize: '13px',
            marginTop: '3px',
            fontFamily: 'Inter, sans-serif',
          }}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
