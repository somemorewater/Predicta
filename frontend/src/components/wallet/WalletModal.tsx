import { useState } from 'react'
import { Copy, LogOut } from 'lucide-react'
import { Modal, Button } from '@/components/common'
import { useUIStore } from '@/store/uiStore'
import { useWalletStore } from '@/store/walletStore'
import { useNotificationStore } from '@/store/notificationStore'
import { WalletService } from '@/services/walletService'
import { truncateAddress, formatNumber } from '@/utils/format'
import styles from './WalletModal.module.css'

const WALLETS = [
  { name: 'Phantom', color: '#AB9FF2', letter: 'P', desc: 'Popular Solana wallet' },
  { name: 'Solflare', color: '#FC822B', letter: 'S', desc: 'Multi-chain Solana wallet' },
  { name: 'Backpack', color: '#E33E3F', letter: 'B', desc: 'xNFT-powered wallet' },
]

function randomMockAddress(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz123456789'
  let out = ''
  for (let i = 0; i < 44; i++) out += chars[Math.floor(Math.random() * chars.length)]
  return out
}

export function WalletModal() {
  const open = useUIStore((s) => s.walletModalOpen)
  const setOpen = useUIStore((s) => s.setWalletModalOpen)
  const { connected, address, balance, setConnected, setBalance, setConnecting, disconnect } = useWalletStore()
  const addToast = useNotificationStore((s) => s.addToast)
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null)

  async function handleConnect(walletName: string) {
    setConnectingWallet(walletName)
    setConnecting(true)
    const mockAddress = randomMockAddress()
    const bal = await WalletService.getBalance(mockAddress)
    setConnected(mockAddress, walletName)
    setBalance(bal)
    setConnectingWallet(null)
    addToast(`Connected to ${walletName}`, 'success')
    setOpen(false)
  }

  function handleDisconnect() {
    disconnect()
    addToast('Wallet disconnected', 'info')
    setOpen(false)
  }

  function handleCopy() {
    if (address) {
      navigator.clipboard.writeText(address)
      addToast('Address copied to clipboard', 'success')
    }
  }

  return (
    <Modal open={open} onClose={() => setOpen(false)} title={connected ? 'Wallet' : 'Connect a Wallet'}>
      {connected && address ? (
        <div className={styles.connectedInfo}>
          <div className={styles.addressRow}>
            {truncateAddress(address, 6)}
            <button className={styles.copyBtn} onClick={handleCopy} aria-label="Copy address">
              <Copy size={15} />
            </button>
          </div>
          <div className={styles.balanceRow}>
            <div className={styles.balanceItem}>
              <span className={styles.balanceLabel}>SOL Balance</span>
              <span className={styles.balanceValue}>{formatNumber(balance.sol)}</span>
            </div>
            <div className={styles.balanceItem}>
              <span className={styles.balanceLabel}>USDC Balance</span>
              <span className={styles.balanceValue}>{formatNumber(balance.usdc)}</span>
            </div>
          </div>
          <Button variant="danger" icon={<LogOut size={15} />} onClick={handleDisconnect}>
            Disconnect
          </Button>
        </div>
      ) : (
        <div className={styles.list}>
          {WALLETS.map((w) => (
            <button
              key={w.name}
              className={styles.walletOption}
              onClick={() => handleConnect(w.name)}
              disabled={!!connectingWallet}
            >
              <span className={styles.icon} style={{ background: w.color }}>{w.letter}</span>
              <div>
                <div className={styles.name}>{connectingWallet === w.name ? 'Connecting…' : w.name}</div>
                <div className={styles.desc}>{w.desc}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </Modal>
  )
}
