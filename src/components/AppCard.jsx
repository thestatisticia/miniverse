export default function AppCard({ app, onClick, size = 'grid' }) {
  const isGrid = size === 'grid'

  return (
    <button
      onClick={onClick}
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding: isGrid ? '18px 16px' : '16px 18px',
        textAlign: 'left',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        display: 'flex',
        flexDirection: isGrid ? 'column' : 'row',
        alignItems: isGrid ? 'flex-start' : 'center',
        gap: isGrid ? '10px' : '14px',
        width: '100%',
        fontFamily: 'Inter, sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(252,255,82,0.3)'
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
      }}
    >
      {/* Icon bubble */}
      <div style={{
        width: isGrid ? '52px' : '46px',
        height: isGrid ? '52px' : '46px',
        borderRadius: '14px',
        background: app.iconBg || 'rgba(252,255,82,0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: isGrid ? '26px' : '22px',
        flexShrink: 0,
      }}>
        {app.icon}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          color: 'white',
          fontWeight: '600',
          fontSize: isGrid ? '14px' : '15px',
          marginBottom: '4px',
          lineHeight: 1.2,
        }}>
          {app.name}
        </p>
        <p style={{
          color: 'rgba(255,255,255,0.4)',
          fontSize: '12px',
          lineHeight: 1.45,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: isGrid ? 'normal' : 'nowrap',
        }}>
          {app.desc}
        </p>

        {isGrid && (
          <span style={{
            display: 'inline-block',
            marginTop: '10px',
            background: 'rgba(252,255,82,0.10)',
            border: '1px solid rgba(252,255,82,0.22)',
            borderRadius: '6px',
            padding: '2px 8px',
            fontSize: '10px',
            color: '#FCFF52',
            fontWeight: '500',
            letterSpacing: '0.3px',
          }}>
            {app.tag}
          </span>
        )}
      </div>

      {/* List-mode right side */}
      {!isGrid && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <span style={{
            background: 'rgba(252,255,82,0.1)',
            border: '1px solid rgba(252,255,82,0.2)',
            borderRadius: '6px',
            padding: '3px 10px',
            fontSize: '11px',
            color: '#FCFF52',
            fontWeight: '500',
          }}>
            {app.tag}
          </span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="9,18 15,12 9,6" />
          </svg>
        </div>
      )}
    </button>
  )
}
