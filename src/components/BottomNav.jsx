import { useNavigate, useLocation } from 'react-router-dom'

function HomeIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? '#FCFF52' : 'none'}
      stroke={active ? '#FCFF52' : 'rgba(255,255,255,0.35)'} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  )
}

function DiscoverIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#FCFF52' : 'rgba(255,255,255,0.35)'} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function ProfileIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#FCFF52' : 'rgba(255,255,255,0.35)'} strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

const tabs = [
  { id: 'home',     label: 'Home',     path: '/',         Icon: HomeIcon },
  { id: 'discover', label: 'Discover', path: '/discover', Icon: DiscoverIcon },
  { id: 'profile',  label: 'Profile',  path: '/profile',  Icon: ProfileIcon },
]

export default function BottomNav() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const activePath = location.pathname

  return (
    <nav style={{
      flexShrink: 0,
      background: 'rgba(18, 2, 28, 0.96)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderTop: '1px solid rgba(255,255,255,0.07)',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '10px 0 28px',
    }}>
      {tabs.map(({ id, label, path, Icon }) => {
        const active = activePath === path
        return (
          <button
            key={id}
            onClick={() => navigate(path)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '5px',
              padding: '6px 28px',
              fontFamily: 'Inter, sans-serif',
              transition: 'opacity 0.15s',
            }}
          >
            <Icon active={active} />
            <span style={{
              fontSize: '10px',
              fontWeight: active ? '600' : '400',
              color: active ? '#FCFF52' : 'rgba(255,255,255,0.35)',
              letterSpacing: '0.3px',
            }}>
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
