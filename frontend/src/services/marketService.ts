import type { Market, MarketFilters, CreateMarketInput, MarketActivity, MarketHolder } from '@/types/market'
import { MOCK_MARKETS, generateActivity, generateHolders } from '@/utils/mockData'
import { delay, randomTxSignature } from './delay'

/**
 * MarketService — mock implementation.
 * Replace method bodies with Anchor program calls (fetch program accounts,
 * deserialize market state, etc.) when the on-chain program is ready.
 */
export const MarketService = {
  async getMarkets(filters?: Partial<MarketFilters>): Promise<Market[]> {
    let result = [...MOCK_MARKETS]
    if (filters?.search) {
      const q = filters.search.toLowerCase()
      result = result.filter((m) => m.title.toLowerCase().includes(q))
    }
    if (filters?.category && filters.category !== 'All') {
      result = result.filter((m) => m.category === filters.category)
    }
    if (filters?.status) {
      result = result.filter((m) => m.status === filters.status)
    }
    switch (filters?.sortBy) {
      case 'volume':
        result.sort((a, b) => b.totalVolume - a.totalVolume)
        break
      case 'liquidity':
        result.sort((a, b) => b.liquidity - a.liquidity)
        break
      case 'closing_soon':
        result.sort((a, b) => a.endDate - b.endDate)
        break
      case 'newest':
      default:
        result.sort((a, b) => b.createdAt - a.createdAt)
    }
    return delay(result, 400)
  },

  async getFeaturedMarkets(): Promise<Market[]> {
    return delay(MOCK_MARKETS.filter((m) => m.featured), 350)
  },

  async getTrendingMarkets(): Promise<Market[]> {
    return delay(MOCK_MARKETS.filter((m) => m.trending), 350)
  },

  async getClosingSoonMarkets(): Promise<Market[]> {
    return delay(
      [...MOCK_MARKETS].sort((a, b) => a.endDate - b.endDate).slice(0, 8),
      350
    )
  },

  async getRecentMarkets(): Promise<Market[]> {
    return delay(
      [...MOCK_MARKETS].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8),
      350
    )
  },

  async getMarketById(id: string): Promise<Market | undefined> {
    return delay(MOCK_MARKETS.find((m) => m.id === id), 300)
  },

  async getMarketActivity(marketId: string): Promise<MarketActivity[]> {
    return delay(generateActivity(marketId), 400)
  },

  async getMarketHolders(marketId: string): Promise<MarketHolder[]> {
    return delay(generateHolders(marketId), 400)
  },

  async createMarket(input: CreateMarketInput): Promise<{ market: Market; txSignature: string }> {
    const newMarket: Market = {
      id: `market-${Date.now()}`,
      title: input.title,
      description: input.description,
      category: input.category,
      image: input.bannerUrl || 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
      creator: 'YourWalletAddress11111111111111111111111',
      createdAt: Date.now(),
      endDate: new Date(input.endDate).getTime(),
      status: 'active',
      yesPrice: 0.5,
      noPrice: 0.5,
      volume24h: 0,
      totalVolume: 0,
      liquidity: input.initialLiquidity,
      holdersCount: 1,
      resolutionMethod: input.resolutionMethod,
      resolutionSource: input.resolutionSource,
      rules: input.rules,
      outcome: 'UNRESOLVED',
      priceHistory: [{ timestamp: Date.now(), yesPrice: 0.5, noPrice: 0.5, probability: 50 }],
      volumeHistory: [{ timestamp: Date.now(), volume: 0 }],
    }
    MOCK_MARKETS.unshift(newMarket)
    return delay({ market: newMarket, txSignature: randomTxSignature() }, 900)
  },
}
