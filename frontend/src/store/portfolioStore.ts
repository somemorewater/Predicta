import { create } from 'zustand'

interface PortfolioState {
  activeTab: 'open' | 'closed' | 'history'
  setActiveTab: (tab: PortfolioState['activeTab']) => void
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  activeTab: 'open',
  setActiveTab: (activeTab) => set({ activeTab }),
}))
