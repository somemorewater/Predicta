import clsx from 'clsx'
import styles from './Skeleton.module.css'

interface SkeletonProps {
  width?: string | number
  height?: string | number
  className?: string
  rounded?: boolean
}

export function Skeleton({ width = '100%', height = 16, className, rounded }: SkeletonProps) {
  return (
    <div
      className={clsx(styles.skeleton, className)}
      style={{ width, height, borderRadius: rounded ? '999px' : undefined }}
    />
  )
}

export function MarketCardSkeleton() {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <Skeleton height={140} className={styles.card} />
      <Skeleton height={14} width="80%" />
      <Skeleton height={14} width="50%" />
      <div style={{ display: 'flex', gap: 8 }}>
        <Skeleton height={34} />
        <Skeleton height={34} />
      </div>
    </div>
  )
}
