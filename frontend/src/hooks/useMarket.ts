import { useQuery } from '@tanstack/react-query'
import { MarketService } from '@/services/marketService'

export function useMarket(id: string | undefined) {
  return useQuery({
    queryKey: ['market', id],
    queryFn: () => MarketService.getMarketById(id!),
    enabled: !!id,
  })
}

export function useMarketActivity(id: string | undefined) {
  return useQuery({
    queryKey: ['market-activity', id],
    queryFn: () => MarketService.getMarketActivity(id!),
    enabled: !!id,
  })
}

export function useMarketHolders(id: string | undefined) {
  return useQuery({
    queryKey: ['market-holders', id],
    queryFn: () => MarketService.getMarketHolders(id!),
    enabled: !!id,
  })
}
