import type { Position, TradeHistoryItem, PortfolioSummary, AllocationSlice, PortfolioPerformancePoint } from '@/types/portfolio'
import { MOCK_POSITIONS, MOCK_TRADE_HISTORY } from '@/utils/mockData'
import { delay } from './delay'

/**
 * PortfolioService — mock implementation.
 * Replace with Anchor account fetches for the connected wallet's
 * position PDAs, aggregated client-side or via an indexer.
 */
export const PortfolioService = {
  async getPositions(walletAddress?: string): Promise<Position[]> {
    return delay(MOCK_POSITIONS, 400)
  },

  async getOpenPositions(): Promise<Position[]> {
    return delay(MOCK_POSITIONS.filter((p) => p.status === 'open'), 350)
  },

  async getClosedPositions(): Promise<Position[]> {
    return delay(MOCK_POSITIONS.filter((p) => p.status === 'closed'), 350)
  },

  async getTradeHistory(): Promise<TradeHistoryItem[]> {
    return delay(MOCK_TRADE_HISTORY, 400)
  },

  async getSummary(): Promise<PortfolioSummary> {
    const open = MOCK_POSITIONS.filter((p) => p.status === 'open')
    const closed = MOCK_POSITIONS.filter((p) => p.status === 'closed')
    const totalInvested = MOCK_POSITIONS.reduce((s, p) => s + p.invested, 0)
    const totalValue = open.reduce((s, p) => s + p.currentValue, 0)
    const unrealizedPnl = open.reduce((s, p) => s + p.pnl, 0)
    const realizedPnl = closed.reduce((s, p) => s + p.pnl, 0)
    const wins = closed.filter((p) => p.outcome === 'won').length
    const winRate = closed.length ? (wins / closed.length) * 100 : 0

    return delay(
      {
        totalValue,
        totalInvested,
        totalPnl: unrealizedPnl + realizedPnl,
        totalPnlPercent: totalInvested ? ((unrealizedPnl + realizedPnl) / totalInvested) * 100 : 0,
        unrealizedPnl,
        realizedPnl,
        winRate,
        totalTrades: MOCK_TRADE_HISTORY.length,
        openPositionsCount: open.length,
        closedPositionsCount: closed.length,
      },
      400
    )
  },

  async getAllocation(): Promise<AllocationSlice[]> {
    const open = MOCK_POSITIONS.filter((p) => p.status === 'open')
    const total = open.reduce((s, p) => s + p.currentValue, 0)
    const byCategory = new Map<string, number>()
    open.forEach((p) => {
      byCategory.set(p.category, (byCategory.get(p.category) || 0) + p.currentValue)
    })
    const slices: AllocationSlice[] = Array.from(byCategory.entries()).map(([category, value]) => ({
      category: category as AllocationSlice['category'],
      value,
      percent: total ? (value / total) * 100 : 0,
    }))
    return delay(slices, 350)
  },

  async getPerformanceHistory(): Promise<PortfolioPerformancePoint[]> {
    const points: PortfolioPerformancePoint[] = []
    let value = 10000
    const now = Date.now()
    let seed = 77
    const rng = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    for (let i = 60; i >= 0; i--) {
      value = Math.max(1000, value + (rng() - 0.45) * 500)
      points.push({ timestamp: now - i * 24 * 60 * 60 * 1000, value: Math.round(value) })
    }
    return delay(points, 400)
  },
}
