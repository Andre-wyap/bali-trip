import { useState } from 'react'
import AddMenuModal from '../components/AddMenuModal'
import { useAuth } from '../context/AuthContext'

const TABS = [
  { key: 'itinerary', label: 'Itinerary', icon: 'map',      iconFilled: 'map'      },
  { key: 'wishlist',  label: 'Wishlist',  icon: 'favorite',  iconFilled: 'favorite' },
  { key: 'expenses',  label: 'Expenses',  icon: 'payments',  iconFilled: 'payments' },
  { key: 'flights',   label: 'Flights',   icon: 'flight',    iconFilled: 'flight'   },
]

const USER_COLORS = {
  'ae0177d1-ab06-434b-bcb1-eeece6b120de': { color: '#0058bb', initials: 'AN' },
  '3e13cf64-c0d1-4be9-8dc2-c4685f951f60': { color: '#006668', initials: 'CA' },
  'fb419a50-a0b8-46d2-bf75-e2b3c65b74dc': { color: '#a03a0f', initials: 'W2' },
  '641c4f04-f5f2-4094-a066-cbc6af9a386f': { color: '#5b4fcf', initials: 'MA' },
  'ba1bb246-80ca-45d2-9973-81f0eaf09fa1': { color: '#b08000', initials: 'CH' },
}

function PlaceholderTab({ name }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
      <div className="w-20 h-20 rounded-3xl bg-[#e4e7ff] flex items-center justify-center mb-5">
        <span className="material-symbols-outlined text-4xl text-[#6c9fff]">construction</span>
      </div>
      <h2
        className="text-2xl font-bold text-[#232c51] mb-2"
        style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
      >
        {name}
      </h2>
      <p className="text-[#515981] text-sm max-w-xs">
        {name} is coming soon — it will be built in the next session.
      </p>
    </div>
  )
}

export default function AppShell() {
  const { session, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('itinerary')
  const [showAddMenu, setShowAddMenu] = useState(false)

  const userMeta = USER_COLORS[session?.user_id] || { color: '#0058bb', initials: '?' }
  const activeTabLabel = TABS.find(t => t.key === activeTab)?.label || ''

  return (
    <div className="min-h-screen bg-[#f7f5ff] flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass-nav flex justify-between items-center px-6 py-4 shadow-sm">
        <div className="flex items-center gap-2">
          <span
            className="text-xl font-bold tracking-tight text-[#0058bb]"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            🌴 Bali Trip
          </span>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 group active:scale-95 transition-transform"
          title={`Logged in as ${session?.user_name} — tap to sign out`}
        >
          <span className="text-xs text-[#515981] group-hover:text-[#232c51] transition-colors hidden sm:block">
            {session?.user_name}
          </span>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-md"
            style={{ backgroundColor: userMeta.color }}
          >
            {userMeta.initials}
          </div>
        </button>
      </header>

      {/* Main content area */}
      <main className="flex flex-col flex-1 pt-[72px] pb-[88px]">
        <PlaceholderTab name={activeTabLabel} />
      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowAddMenu(true)}
        className="fixed bottom-[100px] right-5 w-14 h-14 editorial-gradient text-white rounded-2xl shadow-xl flex items-center justify-center z-50 hover:scale-105 active:scale-95 transition-all duration-200"
        style={{ boxShadow: '0 8px 32px rgba(0,88,187,0.35)' }}
        aria-label="Add to trip"
      >
        <span className="material-symbols-outlined text-3xl font-light">add</span>
      </button>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 w-full z-50 glass-nav shadow-[0_-4px_24px_rgba(35,44,81,0.06)] rounded-t-3xl flex justify-around items-center px-4 pb-6 pt-3">
        {TABS.map(({ key, label, icon }) => {
          const isActive = activeTab === key
          return (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex flex-col items-center justify-center px-5 py-2 rounded-2xl transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-[#dde7f8] text-[#0058bb] scale-105'
                  : 'text-[#515981] hover:text-[#0058bb]'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {icon}
              </span>
              <span className={`mt-1 text-[10px] uppercase tracking-wider font-${isActive ? 'bold' : 'medium'}`}>
                {label}
              </span>
            </button>
          )
        })}
      </nav>

      {/* Add Menu Modal */}
      {showAddMenu && <AddMenuModal onClose={() => setShowAddMenu(false)} />}
    </div>
  )
}
