import { useNavigate } from 'react-router-dom'
import { useAccount } from 'wagmi'
import { useCUSDBalance } from '../hooks/useCUSDBalance'
import AppCard from '../components/AppCard'
import BottomNav from '../components/BottomNav'

const APPS = [
  {
    id: 'split', icon: '💸', name: 'Bill Split',
    desc: 'Split bills with friends', tag: 'Payments', path: '/split',
    iconBg: 'rgba(252,255,82,0.14)',
  },
  {
    id: 'tontine', icon: '🏦', name: 'Tontine',
    desc: 'Group savings pool', tag: 'Savings', path: '/tontine',
    iconBg: 'rgba(78,99,42,0.35)',
  },
  {
    id: 'tip', icon: '💌', name: 'Tip Jar',
    desc: 'Send tips instantly', tag: 'Social', path: '/tip',
    iconBg: 'rgba(180,100,220,0.22)',
  },
  {
    id: 'invoice', icon: '🧾', name: 'Invoice Pay',
    desc: 'Pay invoices fast', tag: 'Payments', path: '/invoice',
    iconBg: 'rgba(80,140,255,0.2)',
  },
]

const ACTIVITY = [
  { type: 'sent',     name: 'Alice K.',  amount: '-5.00',  time: '2h ago' },
  { type: 'received', name: 'John D.',   amount: '+12.00', time: 'Yesterday' },
  { type: 'sent',     name: 'Bob M.',    amount: '-3.50',  time: '2 days ago' },
]

export default function Home() {
  const navigate = useNavigate()
  const { address } = useAccount()
  const { balance, isLoading } = useCUSDBalance()

  const shortAddr = address ? `${address.slice(0, 6)}…${address.slice(-4)}` : 'Connecting...'

  return (
    <div style={{
      minHeight: '100dvh',
      background: '#1A0329',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto' }} className="page-enter">

        {/* ── Top gradient band ── */}
        <div style={{
          background: 'linear-gradient(180deg, rgba(78,99,42,0.18) 0%, transparent 100%)',
          padding: '52px 20px 0',
        }}>
          {/* Header row */}
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', marginBottom: '22px',
          }}>
            <div>
              <span style={{ fontSize: '24px', fontWeight: '900', color: '#FCFF52' }}>mini</span>
              <span style={{ fontSize: '24px', fontWeight: '900', color: 'white' }}>verse</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <button style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: '17px',
              }}>🔔</button>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #FCFF52 0%, #4E632A 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '17px', cursor: 'pointer',
              }}>👤</div>
            </div>
          </div>

          {/* ── Balance card ── */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(78,99,42,0.38) 0%, rgba(252,255,82,0.07) 100%)',
            border: '1px solid rgba(252,255,82,0.18)',
            borderRadius: '28px',
            padding: '28px 24px 24px',
            marginBottom: '26px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Decorative blobs */}
            <div style={{
              position: 'absolute', top: '-50px', right: '-50px',
              width: '180px', height: '180px', borderRadius: '50%',
              background: 'rgba(252,255,82,0.05)',
              pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute', bottom: '-30px', left: '-30px',
              width: '120px', height: '120px', borderRadius: '50%',
              background: 'rgba(78,99,42,0.15)',
              pointerEvents: 'none',
            }} />

            <p style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: '11px',
              letterSpacing: '1.8px',
              fontWeight: '500',
              marginBottom: '10px',
            }}>YOUR BALANCE</p>

            <div style={{
              display: 'flex', alignItems: 'baseline',
              gap: '8px', marginBottom: '6px',
            }}>
              <span style={{
                fontSize: '52px', fontWeight: '900',
                color: 'white', lineHeight: 1,
                fontVariantNumeric: 'tabular-nums',
              }}>
                {isLoading ? '...' : balance}
              </span>
              <span style={{ fontSize: '22px', fontWeight: '700', color: '#FCFF52' }}>cUSD</span>
            </div>

            <p style={{
              color: 'rgba(255,255,255,0.35)',
              fontSize: '12px',
              fontFamily: 'monospace',
              marginBottom: '22px',
            }}>
              {shortAddr}
            </p>

            <div style={{
              height: '1px',
              background: 'rgba(255,255,255,0.08)',
              marginBottom: '20px',
            }} />

            {/* Quick actions */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { label: 'Send',    icon: '↑' },
                { label: 'Receive', icon: '↓' },
                { label: 'Swap',    icon: '⇄' },
              ].map(a => (
                <button key={a.label} style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  borderRadius: '16px',
                  padding: '12px 8px',
                  cursor: 'pointer',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: '6px',
                  transition: 'all 0.2s',
                  fontFamily: 'Inter, sans-serif',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(252,255,82,0.12)'
                    e.currentTarget.style.borderColor = 'rgba(252,255,82,0.25)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
                  }}
                >
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%',
                    background: 'rgba(252,255,82,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '18px', color: '#FCFF52', fontWeight: '700',
                  }}>
                    {a.icon}
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', fontWeight: '500' }}>
                    {a.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Mini Apps ── */}
        <div style={{ padding: '0 20px' }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', marginBottom: '14px',
          }}>
            <h2 style={{ color: 'white', fontSize: '17px', fontWeight: '700' }}>Mini Apps</h2>
            <button
              onClick={() => navigate('/discover')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#FCFF52', fontSize: '13px', fontWeight: '500',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              View all →
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '30px',
          }}>
            {APPS.map(app => (
              <AppCard
                key={app.id}
                app={app}
                onClick={() => navigate(app.path)}
                size="grid"
              />
            ))}
          </div>

          {/* ── Recent Activity ── */}
          <h2 style={{ color: 'white', fontSize: '17px', fontWeight: '700', marginBottom: '14px' }}>
            Recent Activity
          </h2>

          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '20px',
            overflow: 'hidden',
            marginBottom: '32px',
          }}>
            {ACTIVITY.map((tx, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '16px 18px',
                borderBottom: i < ACTIVITY.length - 1
                  ? '1px solid rgba(255,255,255,0.05)' : 'none',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%', flexShrink: 0,
                  background: tx.type === 'sent'
                    ? 'rgba(255,90,90,0.14)'
                    : 'rgba(90,255,140,0.14)',
                  border: `1px solid ${tx.type === 'sent'
                    ? 'rgba(255,90,90,0.22)'
                    : 'rgba(90,255,140,0.22)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px', fontWeight: '700',
                  color: tx.type === 'sent' ? '#FF6B6B' : '#5CE87D',
                }}>
                  {tx.type === 'sent' ? '↑' : '↓'}
                </div>

                <div style={{ flex: 1 }}>
                  <p style={{ color: 'white', fontSize: '14px', fontWeight: '500' }}>
                    {tx.type === 'sent' ? `To ${tx.name}` : `From ${tx.name}`}
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', marginTop: '2px' }}>
                    {tx.time}
                  </p>
                </div>

                <span style={{
                  fontWeight: '700', fontSize: '15px',
                  color: tx.type === 'sent' ? '#FF6B6B' : '#5CE87D',
                }}>
                  {tx.amount}{' '}
                  <span style={{ fontSize: '11px', opacity: 0.65 }}>cUSD</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
