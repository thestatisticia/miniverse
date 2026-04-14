import { useState } from 'react'
import { useSocialConnect } from '../hooks/useSocialConnect'
import { useSendCUSD } from '../hooks/useSendCUSD'
import PageHeader from '../components/PageHeader'
import ConfirmScreen from '../components/ConfirmScreen'

const S = {
  label: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: '11px',
    letterSpacing: '1.5px',
    fontWeight: '600',
    display: 'block',
    marginBottom: '8px',
  },
  card: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '18px',
    overflow: 'hidden',
    marginBottom: '14px',
  },
}

export default function Split() {
  const [total, setTotal]         = useState('')
  const [people, setPeople]       = useState([{ phone: '' }])
  const [showConfirm, setShowConfirm] = useState(false)
  const [isSending, setIsSending] = useState(false)

  const addPerson    = () => setPeople([...people, { phone: '' }])
  const removePerson = i  => people.length > 1 && setPeople(people.filter((_, idx) => idx !== i))
  const updatePhone  = (i, v) => {
    const copy = [...people]; copy[i] = { phone: v }; setPeople(copy)
  }

  const valid     = people.filter(p => p.phone.trim().length > 5)
  const perPerson = valid.length && total
    ? (parseFloat(total) / valid.length).toFixed(2)
    : '0.00'
  const canSend = total && parseFloat(total) > 0 && valid.length > 0

  const { resolvePhone } = useSocialConnect()
  const { sendCUSD } = useSendCUSD()

  const handleSend = async () => {
    if (!canSend) return
    setIsSending(true)

    try {
      for (const p of valid) {
        const address = await resolvePhone(p.phone)
        if (address) {
          await sendCUSD(address, perPerson)
        }
      }
      setShowConfirm(true)
    } catch (err) {
      console.error(err)
    } finally {
      setIsSending(false)
    }
  }

  if (showConfirm) {
    return (
      <ConfirmScreen
        amount={total}
        recipient={`${valid.length} recipient${valid.length > 1 ? 's' : ''}`}
        onDismiss={() => {
          setShowConfirm(false)
          setTotal('')
          setPeople([{ phone: '' }])
        }}
      />
    )
  }

  return (
    <div style={{
      minHeight: '100dvh',
      background: '#1A0329',
      fontFamily: 'Inter, sans-serif',
    }}>
      <PageHeader title="Bill Split" subtitle="Split any bill equally with friends" />

      <div style={{ padding: '0 20px 48px' }} className="page-enter">

        {/* ── Total amount ── */}
        <div style={{ marginBottom: '14px' }}>
          <span style={S.label}>TOTAL AMOUNT</span>
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '18px',
            padding: '4px 6px 4px 20px',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '18px', flexShrink: 0 }}>$</span>
            <input
              type="number" placeholder="0.00" value={total}
              onChange={e => setTotal(e.target.value)}
              style={{
                background: 'none', border: 'none', color: 'white',
                fontSize: '32px', fontWeight: '800', flex: 1, width: '100%',
                outline: 'none', fontFamily: 'Inter, sans-serif',
                fontVariantNumeric: 'tabular-nums',
              }}
            />
            <div style={{
              background: 'rgba(252,255,82,0.14)',
              borderRadius: '12px', padding: '10px 18px',
              color: '#FCFF52', fontWeight: '600', fontSize: '14px', flexShrink: 0,
            }}>
              cUSD
            </div>
          </div>
        </div>

        {/* ── Participants ── */}
        <div style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={S.label}>PARTICIPANTS</span>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>
              {valid.length} added
            </span>
          </div>

          <div style={S.card}>
            {people.map((p, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '14px 16px',
                borderBottom: i < people.length - 1
                  ? '1px solid rgba(255,255,255,0.05)' : 'none',
              }}>
                {/* Number badge */}
                <div style={{
                  width: '30px', height: '30px', borderRadius: '50%',
                  background: 'rgba(252,255,82,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#FCFF52', fontSize: '12px', fontWeight: '700', flexShrink: 0,
                }}>
                  {i + 1}
                </div>

                <input
                  type="tel"
                  placeholder="+254 712 345 678"
                  value={p.phone}
                  onChange={e => updatePhone(i, e.target.value)}
                  style={{
                    background: 'none', border: 'none', color: 'white',
                    fontSize: '15px', flex: 1, outline: 'none',
                    fontFamily: 'Inter, sans-serif',
                  }}
                />

                {/* Resolved check */}
                {p.phone.trim().length > 5 && (
                  <div style={{
                    width: '22px', height: '22px', borderRadius: '50%',
                    background: 'rgba(92,232,125,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#5CE87D', fontSize: '13px', flexShrink: 0,
                  }}>✓</div>
                )}

                {people.length > 1 && (
                  <button onClick={() => removePerson(i)} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(255,80,80,0.55)', fontSize: '20px', padding: '2px',
                    lineHeight: 1, flexShrink: 0,
                  }}>×</button>
                )}
              </div>
            ))}

            {/* Add person */}
            <button onClick={addPerson} style={{
              width: '100%', padding: '14px 16px',
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '12px',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              color: '#FCFF52', fontSize: '14px', fontWeight: '500',
              fontFamily: 'Inter, sans-serif',
            }}>
              <div style={{
                width: '30px', height: '30px', borderRadius: '50%',
                background: 'rgba(252,255,82,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', color: '#FCFF52',
              }}>+</div>
              Add person
            </button>
          </div>
        </div>

        {/* ── Per person summary ── */}
        {total && valid.length > 0 && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(78,99,42,0.28), rgba(252,255,82,0.05))',
            border: '1px solid rgba(252,255,82,0.2)',
            borderRadius: '18px', padding: '18px 20px', marginBottom: '20px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '6px' }}>
                Each person pays
              </p>
              <p style={{ color: 'white', fontSize: '30px', fontWeight: '900', lineHeight: 1 }}>
                {perPerson}
                <span style={{ color: '#FCFF52', fontSize: '16px', fontWeight: '600', marginLeft: '6px' }}>
                  cUSD
                </span>
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>{valid.length} people</p>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginTop: '2px' }}>
                {total} cUSD total
              </p>
            </div>
          </div>
        )}

        {/* ── CTA ── */}
        <button
          className="btn-primary"
          onClick={handleSend}
          disabled={!canSend || isSending}
          style={{
            background: canSend && !isSending ? '#FCFF52' : 'rgba(255,255,255,0.09)',
            color: canSend && !isSending ? '#1A0329' : 'rgba(255,255,255,0.28)',
            cursor: canSend && !isSending ? 'pointer' : 'not-allowed',
          }}
        >
          {isSending
            ? <><div className="spinner" style={{ borderTopColor: '#1A0329' }} /> Sending…</>
            : `Split & Pay${valid.length > 0 ? ` (${valid.length} people)` : ''}`
          }
        </button>
      </div>
    </div>
  )
}
