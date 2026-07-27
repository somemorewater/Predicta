export interface WalletBalance {
  sol: number
  usdc: number
}

export interface WalletInfo {
  address: string
  balance: WalletBalance
  connected: boolean
}
