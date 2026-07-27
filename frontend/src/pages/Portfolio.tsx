import { Wallet, TrendingUp, Target, Percent } from 'lucide-react'
import { StatsCard, Tabs, EmptyState, Skeleton, Badge, Button } from '@/components/common'
import { PositionCard } from '@/components/portfolio/PositionCard'
import { AllocationChart } from '@/components/portfolio/AllocationChart'
import { PerformanceChart } from '@/components/portfolio/PerformanceChart'
import { usePositions, usePortfolioSummary, usePortfolioAllocation, usePortfolioPerformance, useTradeHistory } from '@/hooks/usePortfolio'
import { usePortfolioStore } from '@/store/portfolioStore'
import { useWalletStore } from '@/store/walletStore'
import { useUIStore } from '@/store/uiStore'
import { formatCurrency, formatPercent, formatDateTime, truncateAddress } from '@/utils/format'
import styles from './Portfolio.module.css'

export function Portfolio() {
  const connected = useWalletStore((s) => s.connected)
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen)
  const { activeTab, setActiveTab } = usePortfolioStore()

  const { data: positions, isLoading: positionsLoading } = usePositions()
  const { data: summary, isLoading: summaryLoading } = usePortfolioSummary()
  const { data: allocation } = usePortfolioAllocation()
  const { data: performance } = usePortfolioPerformance()
  const { data: history } = useTradeHistory()

  if (!connected) {
    return (
      <div className="container">
        <EmptyState
          icon={<Wallet size={24} />}
          title="Connect your wallet"
          description="Connect a Solana wallet to view your portfolio, positions, and trade history."
          action={<Button onClick={() => setWalletModalOpen(true)}>Connect Wallet</Button>}
        />
      </div>
    )
  }

  const openPositions = positions?.filter((p) => p.status === 'open') || []
  const closedPositions = positions?.filter((p) => p.status === 'closed') || []

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>Portfolio</h1>
      </div>

      <div className={styles.statsGrid}>
        {summaryLoading || !summary ? (
          <>
            <Skeleton height={110} /><Skeleton height={110} /><Skeleton height={110} /><Skeleton height={110} />
          </>
        ) : (
          <>
            <StatsCard label="Total Value" value={formatCurrency(summary.totalValue)} icon={<Wallet size={18} />} />
            <StatsCard label="Total P/L" value={formatCurrency(summary.totalPnl)} icon={<TrendingUp size={18} />} change={summary.totalPnlPercent} changeLabel="all time" />
            <StatsCard label="Unrealized P/L" value={formatCurrency(summary.unrealizedPnl)} icon={<Target size={18} />} />
            <StatsCard label="Win Rate" value={`${summary.winRate.toFixed(1)}%`} icon={<Percent size={18} />} />
          </>
        )}
      </div>

      <div className={styles.layout}>
        <div>
          <div className={styles.chartCard}>
            <div className={styles.chartTitle}>Portfolio Performance</div>
            {performance ? <PerformanceChart data={performance} /> : <Skeleton height={260} />}
          </div>

          <div style={{ marginTop: 'var(--space-8)' }}>
            <Tabs
              tabs={[
                { value: 'open', label: 'Open Positions', count: openPositions.length },
                { value: 'closed', label: 'Closed Positions', count: closedPositions.length },
                { value: 'history', label: 'Trade History', count: history?.length },
              ]}
              active={activeTab}
              onChange={(v) => setActiveTab(v as typeof activeTab)}
            />

            {activeTab !== 'history' ? (
              <div className={styles.positionsList}>
                {positionsLoading ? (
                  Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} height={76} />)
                ) : (activeTab === 'open' ? openPositions : closedPositions).length === 0 ? (
                  <EmptyState title={`No ${activeTab} positions`} description="Your positions will appear here once you start trading." />
                ) : (
                  (activeTab === 'open' ? openPositions : closedPositions).map((p) => (
                    <PositionCard key={p.id} position={p} />
                  ))
                )}
              </div>
            ) : (
              <div className={styles.tableWrap} style={{ marginTop: 'var(--space-5)' }}>
                <table className={styles.historyTable}>
                  <thead>
                    <tr>
                      <th>Market</th><th>Side</th><th>Type</th><th>Shares</th><th>Price</th><th>Total</th><th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history?.map((t) => (
                      <tr key={t.id}>
                        <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.marketTitle}</td>
                        <td><Badge variant={t.side === 'YES' ? 'yes' : 'no'}>{t.side}</Badge></td>
                        <td style={{ textTransform: 'capitalize' }}>{t.type}</td>
                        <td>{t.shares.toFixed(0)}</td>
                        <td>{(t.price * 100).toFixed(0)}¢</td>
                        <td>{formatCurrency(t.total)}</td>
                        <td className="text-tertiary">{formatDateTime(t.timestamp)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className={styles.sideCol}>
          {allocation && allocation.length > 0 && <AllocationChart data={allocation} />}
        </div>
      </div>
    </div>
  )
}
