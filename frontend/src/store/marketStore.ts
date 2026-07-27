import { create } from 'zustand'
import type { MarketFilters, MarketCategory } from '@/types/market'

interface MarketState {
  filters: MarketFilters
  setSearch: (search: string) => void
  setCategory: (category: MarketCategory | 'All') => void
  setSortBy: (sortBy: MarketFilters['sortBy']) => void
  resetFilters: () => void
}

const defaultFilters: MarketFilters = {
  search: '',
  category: 'All',
  sortBy: 'volume',
}

export const useMarketStore = create<MarketState>((set) => ({
  filters: defaultFilters,
  setSearch: (search) => set((s) => ({ filters: { ...s.filters, search } })),
  setCategory: (category) => set((s) => ({ filters: { ...s.filters, category } })),
  setSortBy: (sortBy) => set((s) => ({ filters: { ...s.filters, sortBy } })),
  resetFilters: () => set({ filters: defaultFilters }),
}))
