import { Wallet } from 'lucide-react'
import { useWalletStore } from '@/store/walletStore'
import { useUIStore } from '@/store/uiStore'
import { truncateAddress, formatNumber } from '@/utils/format'
import styles from './WalletButton.module.css'

export function WalletButton() {
  const { connected, address, balance, connecting } = useWalletStore()
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen)

  if (connected && address) {
    return (
      <button className={styles.connectedBtn} onClick={() => setWalletModalOpen(true)}>
        <span className={styles.balance}>{formatNumber(balance.usdc)} USDC</span>
        <span className={styles.addressChip}>
          <span className={styles.dot} />
          {truncateAddress(address)}
        </span>
      </button>
    )
  }

  return (
    <button className={styles.connectBtn} onClick={() => setWalletModalOpen(true)} disabled={connecting}>
      <Wallet size={16} />
      {connecting ? 'Connecting…' : 'Connect Wallet'}
    </button>
  )
}
