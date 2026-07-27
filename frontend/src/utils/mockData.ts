import type { Market, MarketCategory, PricePoint, VolumePoint, MarketActivity, MarketHolder } from '@/types/market'
import type { Position, TradeHistoryItem } from '@/types/portfolio'
import type { LeaderboardUser } from '@/types/user'

const CATEGORIES: MarketCategory[] = [
  'Crypto', 'Politics', 'Sports', 'Technology', 'Economics', 'Entertainment', 'Science', 'Culture',
]

const IMAGES: Record<MarketCategory, string> = {
  Crypto: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80',
  Politics: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&q=80',
  Sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
  Technology: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
  Economics: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
  Entertainment: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
  Science: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80',
  Culture: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
}

const TITLES: Record<MarketCategory, string[]> = {
  Crypto: [
    'Will Solana surpass $500 by end of 2026?',
    'Will Bitcoin ETF inflows exceed $50B this year?',
    'Will Ethereum flip Bitcoin in market cap by 2027?',
    'Will a major exchange collapse in the next 6 months?',
  ],
  Politics: [
    'Will the incumbent party win the next general election?',
    'Will a new trade agreement be signed this quarter?',
    'Will the proposed tax reform bill pass in Congress?',
  ],
  Sports: [
    'Will the reigning champions repeat next season?',
    'Will a new world record be set at the next Olympics?',
    'Will the underdog team make the playoffs?',
  ],
  Technology: [
    'Will a major AI lab release AGI-level model in 2026?',
    'Will foldable phones outsell standard flagships this year?',
    'Will quantum computing achieve commercial breakeven by 2027?',
  ],
  Economics: [
    'Will the Fed cut rates again this quarter?',
    'Will US inflation drop below 2% this year?',
    'Will global GDP growth exceed 3.5% in 2026?',
  ],
  Entertainment: [
    'Will this year\'s top film cross $1B at the box office?',
    'Will the award show ratings increase from last year?',
    'Will a surprise album drop top the charts this month?',
  ],
  Science: [
    'Will a room-temperature superconductor be confirmed in 2026?',
    'Will a new exoplanet with signs of life be announced?',
    'Will the next Mars mission launch on schedule?',
  ],
  Culture: [
    'Will remote work rates rise above 40% this year?',
    'Will a major city ban private vehicles downtown?',
    'Will a viral trend reshape social media engagement?',
  ],
}

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function randAddr(rng: () => number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789'
  let out = ''
  for (let i = 0; i < 44; i++) out += chars[Math.floor(rng() * chars.length)]
  return out
}

function genPriceHistory(rng: () => number, days: number, startProb: number): PricePoint[] {
  const points: PricePoint[] = []
  let prob = startProb
  const now = Date.now()
  for (let i = days; i >= 0; i--) {
    prob = Math.min(0.95, Math.max(0.05, prob + (rng() - 0.5) * 0.08))
    points.push({
      timestamp: now - i * 24 * 60 * 60 * 1000,
      yesPrice: prob,
      noPrice: 1 - prob,
      probability: prob * 100,
    })
  }
  return points
}

function genVolumeHistory(rng: () => number, days: number): VolumePoint[] {
  const points: VolumePoint[] = []
  const now = Date.now()
  for (let i = days; i >= 0; i--) {
    points.push({
      timestamp: now - i * 24 * 60 * 60 * 1000,
      volume: Math.floor(rng() * 80000 + 5000),
    })
  }
  return points
}

export function generateMarkets(count = 48): Market[] {
  const markets: Market[] = []
  for (let i = 0; i < count; i++) {
    const rng = seededRandom(i * 7919 + 13)
    const category = CATEGORIES[i % CATEGORIES.length]
    const titles = TITLES[category]
    const title = titles[Math.floor(rng() * titles.length)]
    const yesPrice = Math.min(0.92, Math.max(0.08, rng()))
    const daysLeft = Math.floor(rng() * 60) + 1
    const createdDaysAgo = Math.floor(rng() * 30) + 1
    const volume = Math.floor(rng() * 500000 + 10000)

    markets.push({
      id: `market-${i + 1}`,
      title,
      description: `This market resolves to YES if the stated condition is met by the resolution date, as determined by the specified resolution source. Traders can buy YES or NO shares that pay out $1 if correct. This is a decentralized prediction market secured by an on-chain escrow program on Solana.`,
      category,
      image: IMAGES[category],
      creator: randAddr(rng),
      createdAt: Date.now() - createdDaysAgo * 24 * 60 * 60 * 1000,
      endDate: Date.now() + daysLeft * 24 * 60 * 60 * 1000,
      status: daysLeft <= 3 ? 'closing_soon' : 'active',
      yesPrice,
      noPrice: 1 - yesPrice,
      volume24h: Math.floor(rng() * 40000 + 500),
      totalVolume: volume,
      liquidity: Math.floor(rng() * 200000 + 5000),
      holdersCount: Math.floor(rng() * 800 + 20),
      resolutionMethod: (['oracle', 'community_vote', 'admin_resolved'] as const)[Math.floor(rng() * 3)],
      resolutionSource: 'https://resolution-source.example.com/market-data',
      rules: 'This market resolves based on publicly verifiable data from the resolution source at the specified end date. In case of ambiguity, community governance will vote on the final outcome. Partial or delayed data does not invalidate the resolution deadline.',
      outcome: 'UNRESOLVED',
      priceHistory: genPriceHistory(rng, 30, yesPrice),
      volumeHistory: genVolumeHistory(rng, 30),
      featured: i < 6,
      trending: rng() > 0.7,
    })
  }
  return markets
}

export const MOCK_MARKETS = generateMarkets()

export function generateActivity(marketId: string, count = 25): MarketActivity[] {
  const rng = seededRandom(marketId.length * 31 + count)
  const types: MarketActivity['type'][] = ['buy', 'sell', 'buy', 'buy', 'liquidity_add']
  const items: MarketActivity[] = []
  for (let i = 0; i < count; i++) {
    const type = types[Math.floor(rng() * types.length)]
    items.push({
      id: `${marketId}-act-${i}`,
      marketId,
      type,
      side: rng() > 0.5 ? 'YES' : 'NO',
      user: randAddr(rng),
      amount: Math.floor(rng() * 5000 + 50),
      price: Math.round(rng() * 90 + 5) / 100,
      timestamp: Date.now() - i * (Math.floor(rng() * 3 + 1) * 60 * 60 * 1000),
      txSignature: randAddr(rng).slice(0, 32),
    })
  }
  return items
}

export function generateHolders(marketId: string, count = 15): MarketHolder[] {
  const rng = seededRandom(marketId.length * 17 + count)
  const holders: MarketHolder[] = []
  for (let i = 0; i < count; i++) {
    const yesShares = Math.floor(rng() * 10000)
    const noShares = Math.floor(rng() * 8000)
    holders.push({
      address: randAddr(rng),
      yesShares,
      noShares,
      totalValue: yesShares * 0.5 + noShares * 0.5,
    })
  }
  return holders.sort((a, b) => b.totalValue - a.totalValue)
}

export function generatePositions(): Position[] {
  const rng = seededRandom(4242)
  const positions: Position[] = []
  const sample = MOCK_MARKETS.slice(0, 14)
  sample.forEach((m, i) => {
    const side: 'YES' | 'NO' = rng() > 0.5 ? 'YES' : 'NO'
    const avgPrice = Math.round((rng() * 0.6 + 0.2) * 100) / 100
    const currentPrice = side === 'YES' ? m.yesPrice : m.noPrice
    const shares = Math.floor(rng() * 2000 + 100)
    const invested = shares * avgPrice
    const currentValue = shares * currentPrice
    const closed = i % 4 === 0
    positions.push({
      id: `pos-${i}`,
      marketId: m.id,
      marketTitle: m.title,
      marketImage: m.image,
      category: m.category,
      side,
      shares,
      avgPrice,
      currentPrice,
      invested,
      currentValue,
      pnl: currentValue - invested,
      pnlPercent: ((currentValue - invested) / invested) * 100,
      status: closed ? 'closed' : 'open',
      openedAt: Date.now() - Math.floor(rng() * 30 + 1) * 24 * 60 * 60 * 1000,
      closedAt: closed ? Date.now() - Math.floor(rng() * 10) * 24 * 60 * 60 * 1000 : undefined,
      outcome: closed ? (rng() > 0.45 ? 'won' : 'lost') : 'pending',
    })
  })
  return positions
}

export const MOCK_POSITIONS = generatePositions()

export function generateTradeHistory(): TradeHistoryItem[] {
  const rng = seededRandom(9911)
  const items: TradeHistoryItem[] = []
  const sample = MOCK_MARKETS.slice(0, 20)
  sample.forEach((m, i) => {
    const type: 'buy' | 'sell' = rng() > 0.35 ? 'buy' : 'sell'
    const side: 'YES' | 'NO' = rng() > 0.5 ? 'YES' : 'NO'
    const price = Math.round((rng() * 0.8 + 0.1) * 100) / 100
    const shares = Math.floor(rng() * 1500 + 50)
    items.push({
      id: `trade-${i}`,
      marketId: m.id,
      marketTitle: m.title,
      side,
      type,
      shares,
      price,
      total: shares * price,
      timestamp: Date.now() - Math.floor(rng() * 40) * 24 * 60 * 60 * 1000 - Math.floor(rng() * 86400000),
      txSignature: randAddr(rng).slice(0, 32),
    })
  })
  return items.sort((a, b) => b.timestamp - a.timestamp)
}

export const MOCK_TRADE_HISTORY = generateTradeHistory()

const NAMES = ['nova.sol', 'wagmi_dev', 'delta_trader', 'sunrise', 'quantleap', 'baseline', 'northstar', 'sable', 'orbitx', 'kite.sol', 'ledger_pro', 'vertex', 'lumen', 'driftwood', 'apex_alpha', 'echo9', 'candle', 'meridian', 'zenith.sol', 'pulse']

export function generateLeaderboard(): LeaderboardUser[] {
  const rng = seededRandom(5150)
  const users: LeaderboardUser[] = []
  for (let i = 0; i < 20; i++) {
    const volume = Math.floor(rng() * 900000 + 10000)
    const pnl = Math.floor((rng() - 0.3) * 150000)
    users.push({
      rank: i + 1,
      address: randAddr(rng),
      displayName: NAMES[i],
      avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${NAMES[i]}`,
      totalVolume: volume,
      totalPnl: pnl,
      roi: Math.round((pnl / (volume || 1)) * 1000) / 10,
      winRate: Math.round((rng() * 40 + 45) * 10) / 10,
      tradesCount: Math.floor(rng() * 800 + 20),
      liquidityProvided: Math.floor(rng() * 300000),
      accuracy: Math.round((rng() * 30 + 60) * 10) / 10,
    })
  }
  return users
}

export const MOCK_LEADERBOARD = generateLeaderboard()
