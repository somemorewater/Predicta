import type { ReactNode } from 'react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import clsx from 'clsx'
import styles from './StatsCard.module.css'

interface StatsCardProps {
  label: string
  value: string
  icon?: ReactNode
  change?: number
  changeLabel?: string
}

export function StatsCard({ label, value, icon, change, changeLabel }: StatsCardProps) {
  const isPositive = (change ?? 0) >= 0
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        {icon && <span className={styles.iconWrap}>{icon}</span>}
      </div>
      <span className={styles.value}>{value}</span>
      {typeof change === 'number' && (
        <span className={clsx(styles.change, isPositive ? styles.positive : styles.negative)}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(change).toFixed(2)}% {changeLabel}
        </span>
      )}
    </div>
  )
}
