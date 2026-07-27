import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets'
import { clusterApiUrl } from '@solana/web3.js'

/**
 * SolanaProvider wires up the official Solana Wallet Adapter context.
 * The app currently drives wallet UI through its own WalletModal + Zustand
 * store (see src/store/walletStore.ts) with mocked balances/addresses so the
 * whole app is usable without a live RPC connection or deployed program.
 *
 * This provider is still mounted so that swapping the mock wallet flow for
 * real @solana/wallet-adapter hooks (useWallet, useConnection) later is a
 * drop-in change — no restructuring required.
 *
 * Note: Phantom and Solflare ship explicit legacy adapters here. Backpack
 * (and other Wallet Standard compliant wallets) are auto-detected at runtime
 * by the Wallet Standard and don't need an explicit adapter — they'll appear
 * automatically in `wallets` from `useWallet()` if the extension is installed.
 */
export function SolanaProvider({ children }: { children: ReactNode }) {
  const endpoint = useMemo(() => clusterApiUrl('devnet'), [])
  const wallets = useMemo(
    () => [new PhantomWalletAdapter(), new SolflareWalletAdapter()],
    []
  )

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect={false}>
        <WalletModalProvider>{children}</WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}
