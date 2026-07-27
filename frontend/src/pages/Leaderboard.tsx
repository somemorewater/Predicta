import { useState } from 'react'
import clsx from 'clsx'
import { Tabs, Skeleton } from '@/components/common'
import { useLeaderboard } from '@/hooks/useLeaderboard'
import type { LeaderboardCategory } from '@/types/user'
import { formatCurrency, formatPercent, truncateAddress } from '@/utils/format'
import styles from './Leaderboard.module.css'

const TABS: { value: LeaderboardCategory; label: string }[] = [
  { value: 'top_traders', label: 'Top Traders' },
  { value: 'top_liquidity', label: 'Top Liquidity Providers' },
  { value: 'highest_roi', label: 'Highest ROI' },
  { value: 'most_accurate', label: 'Most Accurate' },
]

const METRIC_LABEL: Record<LeaderboardCategory, string> = {
  top_traders: 'Volume',
  top_liquidity: 'Liquidity',
  highest_roi: 'ROI',
  most_accurate: 'Accuracy',
}

export function Leaderboard() {
  const [category, setCategory] = useState<LeaderboardCategory>('top_traders')
  const { data: users, isLoading } = useLeaderboard(category)

  function metricValue(u: NonNullable<typeof users>[number]) {
    switch (category) {
      case 'top_traders': return formatCurrency(u.totalVolume, true)
      case 'top_liquidity': return formatCurrency(u.liquidityProvided, true)
      case 'highest_roi': return formatPercent(u.roi, true)
      case 'most_accurate': return `${u.accuracy.toFixed(1)}%`
    }
  }

  const top3 = users?.slice(0, 3)
  const rest = users?.slice(3)

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>Leaderboard</h1>
        <p className={styles.desc}>Top performers across the Predicta ecosystem.</p>
      </div>

      <Tabs tabs={TABS} active={category} onChange={(v) => setCategory(v as LeaderboardCategory)} />

      <div style={{ marginTop: 'var(--space-8)' }}>
        {isLoading || !top3 ? (
          <div className={styles.podium}>
            <Skeleton height={180} /><Skeleton height={200} /><Skeleton height={180} />
          </div>
        ) : (
          <div className={styles.podium}>
            {top3.map((u, i) => (
              <div key={u.address} className={clsx(styles.podiumCard, i === 0 && styles.first, i === 1 && styles.second, i === 2 && styles.third)}>
                <span className={clsx(styles.rankBadge, styles[`rank${i + 1}`])}>{i + 1}</span>
                <img className={styles.avatar} src={u.avatar} alt="" />
                <span className={styles.podiumName}>{u.displayName}</span>
                <span className={styles.podiumStat}>{metricValue(u)}</span>
                <span className={styles.podiumLabel}>{METRIC_LABEL[category]}</span>
              </div>
            ))}
          </div>
        )}

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Trader</th>
                <th>Volume</th>
                <th>P/L</th>
                <th>Win Rate</th>
                <th>Trades</th>
                <th>{METRIC_LABEL[category]}</th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i}><td colSpan={7}><Skeleton height={20} /></td></tr>
                  ))
                : rest?.map((u) => (
                    <tr key={u.address}>
                      <td className="text-tertiary">#{u.rank}</td>
                      <td>
                        <div className={styles.userCell}>
                          <img className={styles.userAvatar} src={u.avatar} alt="" />
                          <div>
                            <div className={styles.userName}>{u.displayName}</div>
                            <div className={styles.userAddr}>{truncateAddress(u.address)}</div>
                          </div>
                        </div>
                      </td>
                      <td>{formatCurrency(u.totalVolume, true)}</td>
                      <td className={u.totalPnl >= 0 ? 'text-yes' : 'text-no'}>{formatCurrency(u.totalPnl)}</td>
                      <td>{u.winRate.toFixed(1)}%</td>
                      <td>{u.tradesCount}</td>
                      <td style={{ fontWeight: 700 }}>{metricValue(u)}</td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
