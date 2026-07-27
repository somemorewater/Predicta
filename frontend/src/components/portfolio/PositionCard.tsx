import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/common'
import type { Position } from '@/types/portfolio'
import { formatCurrency, formatPercent } from '@/utils/format'
import styles from './PositionCard.module.css'

interface PositionCardProps {
  position: Position
}

export function PositionCard({ position }: PositionCardProps) {
  const navigate = useNavigate()
  const isProfit = position.pnl >= 0

  return (
    <div className={styles.card} onClick={() => navigate(`/market/${position.marketId}`)}>
      <img className={styles.image} src={position.marketImage} alt="" />
      <div className={styles.info}>
        <div className={styles.title}>{position.marketTitle}</div>
        <div className={styles.meta}>
          <Badge variant={position.side === 'YES' ? 'yes' : 'no'}>{position.side}</Badge>
          <span>{position.shares.toFixed(0)} shares</span>
          <span>@ {(position.avgPrice * 100).toFixed(0)}¢</span>
        </div>
      </div>
      <div className={styles.stats}>
        <div className={styles.statCol}>
          <span className={styles.statLabel}>Value</span>
          <span className={styles.statValue}>{formatCurrency(position.currentValue)}</span>
        </div>
        <div className={styles.statCol}>
          <span className={styles.statLabel}>P/L</span>
          <span className={styles.statValue} style={{ color: isProfit ? 'var(--yes-color)' : 'var(--no-color)' }}>
            {isProfit ? '+' : ''}{formatCurrency(position.pnl)} ({formatPercent(position.pnlPercent, true)})
          </span>
        </div>
      </div>
    </div>
  )
}
