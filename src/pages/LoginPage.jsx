import { useState } from 'react'
import PinOverlay from '../components/PinOverlay'
import { useAuth } from '../context/AuthContext'

const USERS = [
  { id: 'ae0177d1-ab06-434b-bcb1-eeece6b120de', name: 'Andrew',   currency: 'MYR', initials: 'AN', color: '#0058bb', bg: '#dde7f5' },
  { id: '3e13cf64-c0d1-4be9-8dc2-c4685f951f60', name: 'Carol',    currency: 'MYR', initials: 'CA', color: '#006668', bg: '#d5f0f0' },
  { id: 'fb419a50-a0b8-46d2-bf75-e2b3c65b74dc', name: 'Wei2',     currency: 'MYR', initials: 'W2', color: '#a03a0f', bg: '#f8e8e1' },
  { id: '641c4f04-f5f2-4094-a066-cbc6af9a386f', name: 'Mayvipah', currency: 'THB', initials: 'MA', color: '#5b4fcf', bg: '#eae8f8' },
  { id: 'ba1bb246-80ca-45d2-9973-81f0eaf09fa1', name: 'Chaaanok', currency: 'THB', initials: 'CH', color: '#b08000', bg: '#f5efd5' },
]

export default function LoginPage() {
  const { login } = useAuth()
  const [selectedUser, setSelectedUser] = useState(null)

  return (
    <div className="min-h-screen bg-[#f7f5ff] flex flex-col relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="fixed top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-[#5af8fb]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[35vw] h-[35vw] bg-[#6c9fff]/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="flex justify-between items-center px-6 py-5 glass-nav sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-[#0058bb]" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            🌴 Bali Trip
          </span>
        </div>
        <div className="text-xs font-semibold text-[#515981] bg-[#e4e7ff] px-3 py-1 rounded-full tracking-wide uppercase">
          Apr 11–15, 2026
        </div>
      </header>

      {/* Hero text */}
      <main className="flex flex-col items-center justify-center flex-1 px-6 pt-10 pb-16">
        <section className="max-w-4xl w-full text-center mb-12">
          <h1
            className="text-5xl md:text-6xl font-extrabold text-[#232c51] mb-4 tracking-tight leading-tight"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Ready for <span className="text-[#0058bb] italic">Bali?</span>
          </h1>
          <p className="text-[#515981] text-lg max-w-md mx-auto">
            Select your profile to continue
          </p>
        </section>

        {/* User grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 w-full max-w-3xl px-2">
          {USERS.map((user, idx) => (
            <button
              key={user.id}
              onClick={() => setSelectedUser(user)}
              className={`flex flex-col items-center gap-4 group transition-all active:scale-95 ${
                idx === 1 ? 'md:mt-8' : idx === 3 ? 'md:mt-12' : ''
              }`}
            >
              <div
                className="relative w-24 h-24 md:w-28 md:h-28 rounded-3xl overflow-hidden transition-all duration-300"
                style={{ boxShadow: '0 4px 24px rgba(35,44,81,0.07)' }}
              >
                {/* Initials avatar */}
                <div
                  className="w-full h-full flex items-center justify-center text-2xl font-bold text-white select-none"
                  style={{ backgroundColor: user.color }}
                >
                  {user.initials}
                </div>
                {/* Hover ring */}
                <div className="absolute inset-0 border-4 border-transparent group-hover:border-[#6c9fff]/50 rounded-3xl transition-all duration-300" />
              </div>
              <span
                className="font-bold text-[#232c51] group-hover:text-[#0058bb] transition-colors text-sm md:text-base"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {user.name}
              </span>
              <span className="text-xs text-[#515981] -mt-3 font-medium">
                {user.currency}
              </span>
            </button>
          ))}
        </div>
      </main>

      {/* PIN Overlay */}
      {selectedUser && (
        <PinOverlay
          user={selectedUser}
          onSuccess={(userData) => {
            setSelectedUser(null)
            login(userData)
          }}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  )
}
