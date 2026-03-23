import { useState } from 'react'

const MENU_ITEMS = [
  { icon: 'favorite',  label: 'Add to Wishlist'  },
  { icon: 'map',       label: 'Add to Itinerary' },
  { icon: 'payments',  label: 'Add Expense'       },
  { icon: 'flight',    label: 'Add Flight'        },
]

export default function AddMenuModal({ onClose }) {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[80] bg-[#020a2f]/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Bottom sheet */}
      <div className="fixed inset-x-0 bottom-0 z-[90] flex justify-center items-end px-4 pb-6">
        <div className="w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col p-6 gap-5 animate-slideUp">
          {/* Drag handle */}
          <div className="w-10 h-1.5 bg-[#a2abd7]/40 rounded-full self-center -mt-1" />

          {/* Title */}
          <div>
            <h2
              className="text-2xl font-extrabold text-[#232c51] tracking-tight"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Add to Trip
            </h2>
            <p className="text-[#515981] text-sm mt-0.5">What would you like to add?</p>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {MENU_ITEMS.map(({ icon, label }) => (
              <button
                key={label}
                onClick={onClose}
                className="w-full flex items-center gap-4 p-4 bg-[#efefff] hover:bg-[#e4e7ff] active:scale-[0.98] rounded-2xl transition-all group"
              >
                <div className="p-3 bg-white rounded-xl shadow-sm group-active:scale-90 transition-transform">
                  <span className="material-symbols-outlined text-[#0058bb]">{icon}</span>
                </div>
                <span
                  className="font-bold text-[#232c51] text-base"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {label}
                </span>
                <span className="material-symbols-outlined text-[#a2abd7] ml-auto text-sm">chevron_right</span>
              </button>
            ))}
          </div>

          {/* Cancel */}
          <button
            onClick={onClose}
            className="w-full py-3 text-center font-semibold text-[#515981] uppercase tracking-widest text-xs hover:text-[#232c51] transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .animate-slideUp { animation: slideUp 0.3s cubic-bezier(0.34, 1.2, 0.64, 1); }
      `}</style>
    </>
  )
}
