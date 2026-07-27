import type { WalletBalance } from '@/types/wallet'
import { delay } from './delay'

/**
 * WalletService — mock implementation.
 * Replace with @solana/web3.js Connection.getBalance and
 * SPL token account lookups (getParsedTokenAccountsByOwner) for USDC.
 */
export const WalletService = {
  async getBalance(address: string): Promise<WalletBalance> {
    return delay(
      {
        sol: Math.round((Math.random() * 20 + 1) * 1000) / 1000,
        usdc: Math.round((Math.random() * 15000 + 500) * 100) / 100,
      },
      300
    )
  },

  async requestAirdrop(address: string): Promise<{ txSignature: string }> {
    return delay({ txSignature: 'AirdropSig' + Math.random().toString(36).slice(2) }, 800)
  },
}
