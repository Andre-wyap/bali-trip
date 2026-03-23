import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { hashPin, verifyPin } from '../lib/crypto'

const USERS = [
  { id: 'ae0177d1-ab06-434b-bcb1-eeece6b120de', name: 'Andrew', currency: 'MYR', initials: 'AN', color: '#0058bb' },
  { id: '3e13cf64-c0d1-4be9-8dc2-c4685f951f60', name: 'Carol',  currency: 'MYR', initials: 'CA', color: '#006668' },
  { id: 'fb419a50-a0b8-46d2-bf75-e2b3c65b74dc', name: 'Wei2',   currency: 'MYR', initials: 'W2', color: '#a03a0f' },
  { id: '641c4f04-f5f2-4094-a066-cbc6af9a386f', name: 'Mayvipah',currency: 'THB', initials: 'MA', color: '#5b4fcf' },
  { id: 'ba1bb246-80ca-45d2-9973-81f0eaf09fa1', name: 'Chaaanok',currency: 'THB', initials: 'CH', color: '#b08000' },
]

export default function PinOverlay({ user, onSuccess, onClose }) {
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [phase, setPhase] = useState('loading') // loading | set-first | set-confirm | verify
  const [shake, setShake] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    async function checkPin() {
      const { data } = await supabase
        .from('users')
        .select('pin_hash')
        .eq('id', user.id)
        .single()
      setPhase(data?.pin_hash ? 'verify' : 'set-first')
    }
    checkPin()
  }, [user.id])

  const triggerShake = (msg) => {
    setShake(true)
    setErrorMsg(msg)
    setPin('')
    setTimeout(() => setShake(false), 600)
  }

  const handleDigit = async (digit) => {
    if (phase === 'loading') return

    if (phase === 'set-first') {
      const next = pin + digit
      setPin(next)
      if (next.length === 4) {
        setConfirmPin(next)
        setPin('')
        setPhase('set-confirm')
        setErrorMsg('')
      }
    } else if (phase === 'set-confirm') {
      const next = pin + digit
      setPin(next)
      if (next.length === 4) {
        if (next === confirmPin) {
          const hash = await hashPin(next)
          await supabase.from('users').update({ pin_hash: hash }).eq('id', user.id)
          onSuccess({ user_id: user.id, user_name: user.name, home_currency: user.currency })
        } else {
          triggerShake("PINs don't match — try again")
          setConfirmPin('')
          setPhase('set-first')
        }
      }
    } else if (phase === 'verify') {
      const next = pin + digit
      setPin(next)
      if (next.length === 4) {
        const { data } = await supabase
          .from('users').select('pin_hash').eq('id', user.id).single()
        const ok = await verifyPin(next, data.pin_hash)
        if (ok) {
          onSuccess({ user_id: user.id, user_name: user.name, home_currency: user.currency })
        } else {
          triggerShake('Incorrect PIN')
        }
      }
    }
  }

  const handleBackspace = () => {
    if (pin.length > 0) setPin(p => p.slice(0, -1))
  }

  const dots = Array.from({ length: 4 }, (_, i) => i < pin.length)

  const title = phase === 'set-first'
    ? 'Set your PIN'
    : phase === 'set-confirm'
    ? 'Confirm your PIN'
    : `Welcome back, ${user.name}`

  const subtitle = phase === 'set-first'
    ? 'Choose a 4-digit PIN for this device'
    : phase === 'set-confirm'
    ? 'Enter your PIN one more time'
    : 'Enter your 4-digit PIN to continue'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center glass-panel"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full mx-4 flex flex-col items-center relative overflow-hidden p-8">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#515981] hover:text-[#232c51] transition-colors p-2 rounded-full hover:bg-[#efefff]"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl editorial-gradient flex items-center justify-center text-white mb-5">
          <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
        </div>

        {/* Avatar + name */}
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold"
            style={{ backgroundColor: user.color }}
          >
            {user.initials}
          </div>
          <h2 className="font-headline text-xl font-bold text-[#232c51]">{title}</h2>
        </div>
        <p className="text-[#515981] text-sm text-center mb-7">{subtitle}</p>

        {/* PIN dots */}
        <div
          className={`flex gap-4 mb-7 transition-all ${shake ? 'animate-shake' : ''}`}
          style={shake ? { animation: 'shake 0.5s ease-in-out' } : {}}
        >
          {dots.map((filled, i) => (
            <div
              key={i}
              className={`w-5 h-5 rounded-full border-2 transition-all duration-150 ${
                filled
                  ? 'bg-[#0058bb] border-[#0058bb] scale-110'
                  : 'bg-transparent border-[#a2abd7]'
              }`}
            />
          ))}
        </div>

        {/* Error */}
        {errorMsg && (
          <p className="text-red-500 text-xs font-medium mb-4 -mt-3">{errorMsg}</p>
        )}

        {/* Number pad */}
        <div className="grid grid-cols-3 gap-3 w-full mb-2">
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <button
              key={n}
              onClick={() => handleDigit(String(n))}
              className="aspect-square flex items-center justify-center text-xl font-bold rounded-2xl text-[#232c51] hover:bg-[#efefff] active:scale-95 transition-all"
            >
              {n}
            </button>
          ))}
          <div /> {/* spacer */}
          <button
            onClick={() => handleDigit('0')}
            className="aspect-square flex items-center justify-center text-xl font-bold rounded-2xl text-[#232c51] hover:bg-[#efefff] active:scale-95 transition-all"
          >
            0
          </button>
          <button
            onClick={handleBackspace}
            className="aspect-square flex items-center justify-center rounded-2xl text-[#515981] hover:bg-[#efefff] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">backspace</span>
          </button>
        </div>

        {/* Loading state */}
        {phase === 'loading' && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-3xl">
            <div className="w-8 h-8 border-2 border-[#0058bb] border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15%  { transform: translateX(-8px); }
          30%  { transform: translateX(8px); }
          45%  { transform: translateX(-6px); }
          60%  { transform: translateX(6px); }
          75%  { transform: translateX(-4px); }
          90%  { transform: translateX(4px); }
        }
      `}</style>
    </div>
  )
}
