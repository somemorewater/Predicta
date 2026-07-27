import { create } from 'zustand'

export type Theme = 'dark' | 'light'

interface UIState {
  theme: Theme
  sidebarOpen: boolean
  walletModalOpen: boolean
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
  setSidebarOpen: (open: boolean) => void
  setWalletModalOpen: (open: boolean) => void
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem('predicta-theme')
  if (stored === 'light' || stored === 'dark') return stored
  return 'dark'
}

export const useUIStore = create<UIState>((set, get) => ({
  theme: getInitialTheme(),
  sidebarOpen: false,
  walletModalOpen: false,
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem('predicta-theme', next)
    set({ theme: next })
  },
  setTheme: (theme) => {
    window.localStorage.setItem('predicta-theme', theme)
    set({ theme })
  },
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setWalletModalOpen: (walletModalOpen) => set({ walletModalOpen }),
}))
