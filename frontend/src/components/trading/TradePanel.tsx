import { useState, useMemo } from 'react'
import clsx from 'clsx'
import type { Market } from '@/types/market'
import { Button, Input } from '@/components/common'
import { TradeService } from '@/services/tradeService'
import { useWalletStore } from '@/store/walletStore'
import { useUIStore } from '@/store/uiStore'
import { useNotificationStore } from '@/store/notificationStore'
import { formatCurrency, formatPrice } from '@/utils/format'
import styles from './TradePanel.module.css'

interface TradePanelProps {
  market: Market
  initialSide?: 'YES' | 'NO'
}

const QUICK_AMOUNTS = [10, 50, 100, 500]

export function TradePanel({ market, initialSide = 'YES' }: TradePanelProps) {
  const [side, setSide] = useState<'YES' | 'NO'>(initialSide)
  const [action, setAction] = useState<'buy' | 'sell'>('buy')
  const [amount, setAmount] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const { connected, balance } = useWalletStore()
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen)
  const addToast = useNotificationStore((s) => s.addToast)

  const price = side === 'YES' ? market.yesPrice : market.noPrice
  const amountNum = parseFloat(amount) || 0
  const fee = amountNum * 0.02
  const shares = amountNum > 0 ? (amountNum - fee) / price : 0
  const potentialPayout = shares * 1

  async function handleSubmit() {
    if (!connected) {
      setWalletModalOpen(true)
      return
    }
    if (amountNum <= 0) {
      addToast('Enter an amount to trade', 'warning')
      return
    }
    setSubmitting(true)
    try {
      const result = await TradeService.placeOrder({
        marketId: market.id,
        side,
        action,
        amountUsdc: amountNum,
        price,
      })
      addToast(`${action === 'buy' ? 'Bought' : 'Sold'} ${result.filledShares.toFixed(1)} ${side} shares`, 'success')
      setAmount('')
    } catch {
      addToast('Trade failed. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.panel}>
      <div className={styles.sideToggle}>
        <button
          className={clsx(styles.sideBtn, side === 'YES' && styles.yesActive)}
          onClick={() => setSide('YES')}
        >
          YES {formatPrice(market.yesPrice)}
        </button>
        <button
          className={clsx(styles.sideBtn, side === 'NO' && styles.noActive)}
          onClick={() => setSide('NO')}
        >
          NO {formatPrice(market.noPrice)}
        </button>
      </div>

      <div className={styles.actionToggle}>
        <button className={clsx(styles.actionBtn, action === 'buy' && styles.actionActive)} onClick={() => setAction('buy')}>Buy</button>
        <button className={clsx(styles.actionBtn, action === 'sell' && styles.actionActive)} onClick={() => setAction('sell')}>Sell</button>
      </div>

      <Input
        label="Amount (USDC)"
        type="number"
        min={0}
        placeholder="0.00"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div className={styles.quickAmounts}>
        {QUICK_AMOUNTS.map((a) => (
          <button key={a} className={styles.quickBtn} onClick={() => setAmount(String(a))}>${a}</button>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>Avg. price</span>
          <strong>{formatPrice(price)}</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Est. fee (2%)</span>
          <strong>{formatCurrency(fee)}</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Shares received</span>
          <strong>{shares.toFixed(2)}</strong>
        </div>
        <div className={styles.summaryRow}>
          <span>Potential payout</span>
          <strong className={side === 'YES' ? 'text-yes' : 'text-no'}>{formatCurrency(potentialPayout)}</strong>
        </div>
      </div>

      <Button
        variant={side === 'YES' ? 'yes' : 'no'}
        size="lg"
        fullWidth
        loading={submitting}
        onClick={handleSubmit}
      >
        {!connected ? 'Connect Wallet to Trade' : `${action === 'buy' ? 'Buy' : 'Sell'} ${side}`}
      </Button>

      {connected && (
        <div className={styles.walletNote}>Balance: {formatCurrency(balance.usdc)} USDC available</div>
      )}
    </div>
  )
}
