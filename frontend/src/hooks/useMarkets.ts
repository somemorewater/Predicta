import { useQuery } from '@tanstack/react-query'
import { MarketService } from '@/services/marketService'
import type { MarketFilters } from '@/types/market'

export function useMarkets(filters?: Partial<MarketFilters>) {
  return useQuery({
    queryKey: ['markets', filters],
    queryFn: () => MarketService.getMarkets(filters),
  })
}

export function useFeaturedMarkets() {
  return useQuery({ queryKey: ['markets', 'featured'], queryFn: MarketService.getFeaturedMarkets })
}

export function useTrendingMarkets() {
  return useQuery({ queryKey: ['markets', 'trending'], queryFn: MarketService.getTrendingMarkets })
}

export function useClosingSoonMarkets() {
  return useQuery({ queryKey: ['markets', 'closing_soon'], queryFn: MarketService.getClosingSoonMarkets })
}

export function useRecentMarkets() {
  return useQuery({ queryKey: ['markets', 'recent'], queryFn: MarketService.getRecentMarkets })
}
