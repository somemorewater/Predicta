import type { MarketCategory } from './market'

export interface Position {
  id: string
  marketId: string
  marketTitle: string
  marketImage: string
  category: MarketCategory
  side: 'YES' | 'NO'
  shares: number
  avgPrice: number
  currentPrice: number
  invested: number
  currentValue: number
  pnl: number
  pnlPercent: number
  status: 'open' | 'closed'
  openedAt: number
  closedAt?: number
  outcome?: 'won' | 'lost' | 'pending'
}

export interface TradeHistoryItem {
  id: string
  marketId: string
  marketTitle: string
  side: 'YES' | 'NO'
  type: 'buy' | 'sell'
  shares: number
  price: number
  total: number
  timestamp: number
  txSignature: string
}

export interface PortfolioSummary {
  totalValue: number
  totalInvested: number
  totalPnl: number
  totalPnlPercent: number
  unrealizedPnl: number
  realizedPnl: number
  winRate: number
  totalTrades: number
  openPositionsCount: number
  closedPositionsCount: number
}

export interface AllocationSlice {
  category: MarketCategory
  value: number
  percent: number
}

export interface PortfolioPerformancePoint {
  timestamp: number
  value: number
}
