export interface LeaderboardUser {
  rank: number
  address: string
  displayName: string
  avatar: string
  totalVolume: number
  totalPnl: number
  roi: number
  winRate: number
  tradesCount: number
  liquidityProvided: number
  accuracy: number
}

export type LeaderboardCategory = 'top_traders' | 'top_liquidity' | 'highest_roi' | 'most_accurate'

export interface NotificationItem {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  timestamp: number
}

export interface UserSettings {
  theme: 'dark' | 'light'
  language: string
  notifications: {
    priceAlerts: boolean
    marketResolution: boolean
    tradeConfirmations: boolean
    marketing: boolean
  }
  walletPreferences: {
    autoConnect: boolean
    preferredWallet: string | null
    slippageTolerance: number
  }
  security: {
    twoFactorEnabled: boolean
    transactionConfirmation: boolean
  }
}
