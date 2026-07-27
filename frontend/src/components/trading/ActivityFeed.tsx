import { ArrowDownLeft, ArrowUpRight, Droplets, Sparkles } from 'lucide-react'
import type { MarketActivity } from '@/types/market'
import { truncateAddress, timeAgo, formatCurrency } from '@/utils/format'
import styles from './ActivityFeed.module.css'

const ICONS: Record<MarketActivity['type'], React.ReactNode> = {
  buy: <ArrowUpRight size={16} />,
  sell: <ArrowDownLeft size={16} />,
  liquidity_add: <Droplets size={16} />,
  liquidity_remove: <Droplets size={16} />,
  create: <Sparkles size={16} />,
  resolve: <Sparkles size={16} />,
}

const LABELS: Record<MarketActivity['type'], string> = {
  buy: 'bought',
  sell: 'sold',
  liquidity_add: 'added liquidity',
  liquidity_remove: 'removed liquidity',
  create: 'created market',
  resolve: 'resolved market',
}

interface ActivityFeedProps {
  activities: MarketActivity[]
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>Activity</div>
      <div className={styles.list}>
        {activities.slice(0, 12).map((a) => (
          <div className={styles.row} key={a.id}>
            <span className={`${styles.iconWrap} ${styles[a.type]}`}>{ICONS[a.type]}</span>
            <div className={styles.info}>
              <div className={styles.mainLine}>
                {truncateAddress(a.user)} {LABELS[a.type]} {a.side && <span className={a.side === 'YES' ? 'text-yes' : 'text-no'}>{a.side}</span>}
              </div>
              <div className={styles.subLine}>{timeAgo(a.timestamp)}</div>
            </div>
            <div className={styles.amount}>{formatCurrency(a.amount)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
