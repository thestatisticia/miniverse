import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import AppCard from '../components/AppCard'
import BottomNav from '../components/BottomNav'

const ALL_APPS = [
  { id: 'split',    icon: '💸', name: 'Bill Split',     desc: 'Split any bill equally among friends instantly',    tag: 'Payments',  path: '/split',    iconBg: 'rgba(252,255,82,0.14)' },
  { id: 'tontine',  icon: '🏦', name: 'Tontine',        desc: 'Community on-chain savings pools with your group',  tag: 'Savings',   path: '/tontine',  iconBg: 'rgba(78,99,42,0.35)' },
  { id: 'tip',      icon: '💌', name: 'Tip Jar',        desc: 'Send tips to anyone using just their phone number', tag: 'Social',    path: '/tip',      iconBg: 'rgba(180,100,220,0.22)' },
  { id: 'invoice',  icon: '🧾', name: 'Invoice Pay',    desc: 'Create invoices and get paid in cUSD',              tag: 'Payments',  path: '/invoice',  iconBg: 'rgba(80,140,255,0.2)' },
  { id: 'vault',    icon: '🏛️', name: 'Savings Vault',  desc: 'Earn yield on your idle cUSD holdings',            tag: 'Savings',   path: '/vault',    iconBg: 'rgba(78,99,42,0.3)' },
  { id: 'merchant', icon: '🛒', name: 'Merchant Pay',   desc: 'Accept cUSD payments at your business',            tag: 'Utilities', path: '/merchant', iconBg: 'rgba(80,200,255,0.16)' },
  { id: 'p2p',      icon: '🔄', name: 'P2P Exchange',   desc: 'Trade cTokens peer-to-peer with local users',      tag: 'Exchange',  path: '/p2p',      iconBg: 'rgba(200,150,50,0.2)' },
  { id: 'rewards',  icon: '🎁', name: 'Rewards Hub',    desc: 'Earn Celo rewards for everyday on-chain activity', tag: 'Social',    path: '/rewards',  iconBg: 'rgba(220,80,100,0.2)' },
]

const CATS = ['All', 'Payments', 'Savings', 'Social', 'Utilities', 'Exchange']

export default function Discover() {
  const [search,  setSearch]  = useState('')
  const [cat,     setCat]     = useState('All')
  const navigate = useNavigate()

  const filtered = useMemo(() =>
    ALL_APPS.filter(app => {
      const q   = search.toLowerCase()
      const hit = app.name.toLowerCase().includes(q) || app.desc.toLowerCase().includes(q)
      return hit && (cat === 'All' || app.tag === cat)
    }),
    [search, cat]
  )

  return (
    <div style={{
      minHeight: '100dvh', background: '#1A0329',
      display: 'flex', flexDirection: 'column',
      fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{ flex: 1, overflowY: 'auto' }} className="page-enter">

        {/* ── Header ── */}
        <div style={{
          padding: '52px 20px 0',
          background: 'linear-gradient(180deg, rgba(78,99,42,0.14) 0%, transparent 100%)',
        }}>
          <div style={{ marginBottom: '18px' }}>
            <span style={{ fontSize: '24px', fontWeight: '900', color: '#FCFF52' }}>mini</span>
            <span style={{ fontSize: '24px', fontWeight: '900', color: 'white' }}>verse</span>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h1 style={{ color: 'white', fontSize: '26px', fontWeight: '900', marginBottom: '4px' }}>
              Discover
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '14px' }}>
              {ALL_APPS.length} mini apps on Celo
            </p>
          </div>

          {/* Search bar */}
          <div style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '16px', padding: '12px 16px',
            display: 'flex', alignItems: 'center', gap: '10px',
            marginBottom: '20px',
            transition: 'border-color 0.2s',
          }}
            onFocus={() => {}}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text" placeholder="Search apps…"
              value={search} onChange={e => setSearch(e.target.value)}
              style={{
                background: 'none', border: 'none', color: 'white',
                fontSize: '15px', flex: 1,
                outline: 'none', fontFamily: 'Inter, sans-serif',
              }}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(255,255,255,0.35)', fontSize: '20px', lineHeight: 1,
              }}>×</button>
            )}
          </div>
        </div>

        {/* ── Category pills ── */}
        <div style={{
          display: 'flex', gap: '8px',
          padding: '0 20px 20px',
          overflowX: 'auto',
        }}>
          {CATS.map(c => {
            const active = cat === c
            return (
              <button key={c} onClick={() => setCat(c)} style={{
                background: active ? '#FCFF52' : 'rgba(255,255,255,0.06)',
                border: `1px solid ${active ? '#FCFF52' : 'rgba(255,255,255,0.09)'}`,
                borderRadius: '20px', padding: '7px 16px',
                color: active ? '#1A0329' : 'rgba(255,255,255,0.5)',
                fontSize: '13px', fontWeight: active ? '700' : '400',
                cursor: 'pointer', flexShrink: 0,
                fontFamily: 'Inter, sans-serif',
                transition: 'all 0.15s',
              }}>
                {c}
              </button>
            )
          })}
        </div>

        {/* ── App list ── */}
        <div style={{ padding: '0 20px 40px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filtered.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '70px 20px',
              color: 'rgba(255,255,255,0.28)',
            }}>
              <p style={{ fontSize: '48px', marginBottom: '14px' }}>🔍</p>
              <p style={{ fontSize: '17px', fontWeight: '600', color: 'rgba(255,255,255,0.45)', marginBottom: '6px' }}>
                No apps found
              </p>
              <p style={{ fontSize: '13px' }}>Try a different search or category</p>
            </div>
          ) : filtered.map(app => (
            <AppCard
              key={app.id}
              app={app}
              size="list"
              onClick={() => navigate(app.path)}
            />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
