import { useState, useEffect } from 'react'
import { useSocialConnect } from '../hooks/useSocialConnect'
import { useSendCUSD } from '../hooks/useSendCUSD'
import PageHeader from '../components/PageHeader'
import ConfirmScreen from '../components/ConfirmScreen'

const QUICK = ['1', '2', '5', '10', '20', '50']

export default function Tip() {
  const [phone,  setPhone]  = useState('')
  const [amount, setAmount] = useState('')
  const [note,   setNote]   = useState('')
  const [showConfirm, setShowConfirm] = useState(false)

  const { resolvePhone, isResolving, resolvedAddress } = useSocialConnect()
  const { sendCUSD, isPending: isSendingTx, isSuccess: isSendSuccess } = useSendCUSD()

  const isSending = isResolving || isSendingTx
  const canSend = phone.trim().length > 5 && amount && parseFloat(amount) > 0

  useEffect(() => {
    if (isSendSuccess) {
      setShowConfirm(true)
    }
  }, [isSendSuccess])

  const handleSend = async () => {
    if (!canSend) return
    
    try {
      const address = await resolvePhone(phone)
      if (address) {
        await sendCUSD(address, amount)
      }
    } catch (err) {
      console.error(err)
    }
  }

  if (showConfirm) {
    return (
      <ConfirmScreen
        amount={amount}
        recipient={phone}
        onDismiss={() => {
          setShowConfirm(false)
          setPhone(''); setAmount(''); setNote('')
        }}
      />
    )
  }

  return (
    <div style={{ minHeight: '100dvh', background: '#1A0329', fontFamily: 'Inter, sans-serif' }}>
      <PageHeader title="Tip Jar" subtitle="Send a tip to anyone with a phone number" />

      <div style={{ padding: '0 20px 48px' }} className="page-enter">

        {/* ── Recipient ── */}
        <div style={{ marginBottom: '14px' }}>
          <span style={{
            color: 'rgba(255,255,255,0.45)', fontSize: '11px',
            letterSpacing: '1.5px', fontWeight: '600',
            display: 'block', marginBottom: '8px',
          }}>
            SEND TO
          </span>
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            border: `1px solid ${phone.trim().length > 5 ? 'rgba(92,232,125,0.3)' : 'rgba(255,255,255,0.10)'}`,
            borderRadius: '18px', padding: '14px 16px',
            display: 'flex', alignItems: 'center', gap: '12px',
            transition: 'border-color 0.2s',
          }}>
            <div style={{
              width: '38px', height: '38px', borderRadius: '12px',
              background: 'rgba(180,100,220,0.22)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '20px', flexShrink: 0,
            }}>💌</div>
            <input
              type="tel" placeholder="+254 712 345 678"
              value={phone} onChange={e => setPhone(e.target.value)}
              style={{
                background: 'none', border: 'none', color: 'white',
                fontSize: '16px', flex: 1, outline: 'none',
                fontFamily: 'Inter, sans-serif',
              }}
            />
            {phone.trim().length > 5 && (
              <div style={{
                width: '26px', height: '26px', borderRadius: '50%',
                background: 'rgba(92,232,125,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#5CE87D', fontSize: '14px', fontWeight: '700', flexShrink: 0,
              }}>✓</div>
            )}
          </div>
          {phone.trim().length > 5 && (
            <p style={{
              color: 'rgba(92,232,125,0.7)', fontSize: '11px',
              marginTop: '5px', paddingLeft: '4px',
            }}>
              Address resolved via SocialConnect
            </p>
          )}
        </div>

        {/* ── Amount ── */}
        <div style={{ marginBottom: '14px' }}>
          <span style={{
            color: 'rgba(255,255,255,0.45)', fontSize: '11px',
            letterSpacing: '1.5px', fontWeight: '600',
            display: 'block', marginBottom: '8px',
          }}>
            AMOUNT
          </span>
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '18px', padding: '4px 6px 4px 20px',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '18px', flexShrink: 0 }}>$</span>
            <input
              type="number" placeholder="0.00"
              value={amount} onChange={e => setAmount(e.target.value)}
              style={{
                background: 'none', border: 'none', color: 'white',
                fontSize: '36px', fontWeight: '900', flex: 1, width: '100%',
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

          {/* Quick amounts */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
            {QUICK.map(q => (
              <button key={q} onClick={() => setAmount(q)} style={{
                background: amount === q ? 'rgba(252,255,82,0.18)' : 'rgba(255,255,255,0.06)',
                border: `1px solid ${amount === q ? 'rgba(252,255,82,0.4)' : 'rgba(255,255,255,0.09)'}`,
                borderRadius: '20px', padding: '6px 15px',
                color: amount === q ? '#FCFF52' : 'rgba(255,255,255,0.45)',
                fontSize: '13px', fontWeight: amount === q ? '600' : '400',
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                transition: 'all 0.15s',
              }}>
                ${q}
              </button>
            ))}
          </div>
        </div>

        {/* ── Note ── */}
        <div style={{ marginBottom: '20px' }}>
          <span style={{
            color: 'rgba(255,255,255,0.45)', fontSize: '11px',
            letterSpacing: '1.5px', fontWeight: '600',
            display: 'block', marginBottom: '8px',
          }}>
            MESSAGE <span style={{ color: 'rgba(255,255,255,0.22)', fontWeight: '400', letterSpacing: '0' }}>· optional</span>
          </span>
          <textarea
            placeholder="Great work! 🎉"
            value={note}
            onChange={e => setNote(e.target.value)}
            rows={3}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: '18px', padding: '14px 18px',
              color: 'white', fontSize: '15px', width: '100%',
              outline: 'none', fontFamily: 'Inter, sans-serif',
              resize: 'none', lineHeight: 1.55,
              transition: 'border-color 0.2s',
              caretColor: '#FCFF52',
            }}
            onFocus={e  => e.target.style.borderColor = 'rgba(252,255,82,0.4)'}
            onBlur={e   => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
          />
        </div>

        {/* ── Preview ── */}
        {canSend && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(180,100,220,0.14), rgba(252,255,82,0.05))',
            border: '1px solid rgba(252,255,82,0.15)',
            borderRadius: '18px', padding: '18px 20px', marginBottom: '20px',
          }}>
            <p style={{
              color: 'rgba(255,255,255,0.4)', fontSize: '11px',
              letterSpacing: '1.2px', marginBottom: '12px',
            }}>PREVIEW</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '14px',
                background: 'rgba(180,100,220,0.22)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '22px', flexShrink: 0,
              }}>💌</div>
              <div>
                <p style={{ color: 'white', fontWeight: '700', fontSize: '17px' }}>
                  {amount} <span style={{ color: '#FCFF52' }}>cUSD</span>
                </p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginTop: '2px' }}>
                  → {phone}
                </p>
                {note && (
                  <p style={{
                    color: 'rgba(255,255,255,0.35)', fontSize: '12px',
                    marginTop: '4px', fontStyle: 'italic',
                  }}>
                    "{note}"
                  </p>
                )}
              </div>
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
            : `Send Tip${amount ? ` · ${amount} cUSD` : ''}`
          }
        </button>
      </div>
    </div>
  )
}
