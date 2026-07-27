export type MarketCategory =
  | 'Crypto'
  | 'Politics'
  | 'Sports'
  | 'Technology'
  | 'Economics'
  | 'Entertainment'
  | 'Science'
  | 'Culture'

export type MarketStatus = 'active' | 'closing_soon' | 'resolved' | 'closed'

export type ResolutionMethod = 'oracle' | 'community_vote' | 'admin_resolved'

export type MarketOutcome = 'YES' | 'NO' | 'UNRESOLVED'

export interface PricePoint {
  timestamp: number
  yesPrice: number
  noPrice: number
  probability: number
}

export interface VolumePoint {
  timestamp: number
  volume: number
}

export interface MarketActivity {
  id: string
  marketId: string
  type: 'buy' | 'sell' | 'liquidity_add' | 'liquidity_remove' | 'create' | 'resolve'
  side?: 'YES' | 'NO'
  user: string
  amount: number
  price: number
  timestamp: number
  txSignature: string
}

export interface MarketHolder {
  address: string
  yesShares: number
  noShares: number
  totalValue: number
}

export interface Market {
  id: string
  title: string
  description: string
  category: MarketCategory
  image: string
  creator: string
  createdAt: number
  endDate: number
  status: MarketStatus
  yesPrice: number
  noPrice: number
  volume24h: number
  totalVolume: number
  liquidity: number
  holdersCount: number
  resolutionMethod: ResolutionMethod
  resolutionSource: string
  rules: string
  outcome: MarketOutcome
  priceHistory: PricePoint[]
  volumeHistory: VolumePoint[]
  featured?: boolean
  trending?: boolean
}

export interface CreateMarketInput {
  title: string
  description: string
  category: MarketCategory
  bannerUrl?: string
  endDate: string
  initialLiquidity: number
  resolutionMethod: ResolutionMethod
  resolutionSource: string
  rules: string
}

export interface MarketFilters {
  search: string
  category: MarketCategory | 'All'
  status?: MarketStatus
  sortBy: 'volume' | 'liquidity' | 'newest' | 'closing_soon'
}
