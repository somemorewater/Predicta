import { create } from 'zustand'
import type { WalletBalance } from '@/types/wallet'

interface WalletState {
  address: string | null
  connected: boolean
  connecting: boolean
  balance: WalletBalance
  walletName: string | null
  setConnected: (address: string, walletName: string) => void
  setBalance: (balance: WalletBalance) => void
  setConnecting: (connecting: boolean) => void
  disconnect: () => void
}

export const useWalletStore = create<WalletState>((set) => ({
  address: null,
  connected: false,
  connecting: false,
  balance: { sol: 0, usdc: 0 },
  walletName: null,
  setConnected: (address, walletName) => set({ address, connected: true, walletName, connecting: false }),
  setBalance: (balance) => set({ balance }),
  setConnecting: (connecting) => set({ connecting }),
  disconnect: () => set({ address: null, connected: false, walletName: null, balance: { sol: 0, usdc: 0 } }),
}))
