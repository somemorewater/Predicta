import { useQuery } from '@tanstack/react-query'
import { PortfolioService } from '@/services/portfolioService'

export function usePositions() {
  return useQuery({ queryKey: ['portfolio', 'positions'], queryFn: () => PortfolioService.getPositions() })
}

export function usePortfolioSummary() {
  return useQuery({ queryKey: ['portfolio', 'summary'], queryFn: PortfolioService.getSummary })
}

export function usePortfolioAllocation() {
  return useQuery({ queryKey: ['portfolio', 'allocation'], queryFn: PortfolioService.getAllocation })
}

export function usePortfolioPerformance() {
  return useQuery({ queryKey: ['portfolio', 'performance'], queryFn: PortfolioService.getPerformanceHistory })
}

export function useTradeHistory() {
  return useQuery({ queryKey: ['portfolio', 'trade-history'], queryFn: PortfolioService.getTradeHistory })
}
