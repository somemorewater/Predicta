import { useParams, useSearchParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Users, DollarSign, Droplets, Gavel } from 'lucide-react'
import { Badge, ErrorState, Skeleton } from '@/components/common'
import { ProbabilityBar } from '@/components/market/ProbabilityBar'
import { TradePanel } from '@/components/trading/TradePanel'
import { ProbabilityChart } from '@/components/trading/ProbabilityChart'
import { PriceHistoryChart } from '@/components/trading/PriceHistoryChart'
import { VolumeChart } from '@/components/trading/VolumeChart'
import { ActivityFeed } from '@/components/trading/ActivityFeed'
import { HoldersList } from '@/components/trading/HoldersList'
import { useMarket, useMarketActivity, useMarketHolders } from '@/hooks/useMarket'
import { formatCurrency, formatDate, formatTimeRemaining } from '@/utils/format'
import styles from './MarketDetails.module.css'

export function MarketDetails() {
  const { id } = useParams<{ id: string }>()
  const [searchParams] = useSearchParams()
  const initialSide = (searchParams.get('side') as 'YES' | 'NO') || 'YES'

  const { data: market, isLoading, isError, refetch } = useMarket(id)
  const { data: activity } = useMarketActivity(id)
  const { data: holders } = useMarketHolders(id)

  if (isLoading) {
    return (
      <div className="container" style={{ paddingTop: 'var(--space-8)' }}>
        <Skeleton height={260} />
      </div>
    )
  }

  if (isError || !market) {
    return (
      <div className="container">
        <ErrorState title="Market not found" description="This market may have been removed or the link is incorrect." onRetry={refetch} />
      </div>
    )
  }

  const resolutionLabel = {
    oracle: 'Oracle Feed',
    community_vote: 'Community Vote',
    admin_resolved: 'Admin Resolved',
  }[market.resolutionMethod]

  return (
    <div>
      <div className={styles.banner}>
        <img className={styles.bannerImg} src={market.image} alt="" />
        <div className={styles.bannerOverlay}>
          <div className="container">
            <div className={styles.bannerContent}>
              <Link to="/explore" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#fff', fontSize: '0.85rem', marginBottom: 12, opacity: 0.85 }}>
                <ArrowLeft size={15} /> Back to markets
              </Link>
              <div className={styles.badgeRow}>
                <Badge variant="accent">{market.category}</Badge>
                <Badge variant={market.status === 'closing_soon' ? 'warn' : 'default'}>
                  {market.status === 'closing_soon' ? 'Closing Soon' : 'Active'}
                </Badge>
              </div>
              <h1 className={styles.marketTitle}>{market.title}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          <div className={styles.main}>
            <div className={styles.card}>
              <ProbabilityBar yesPrice={market.yesPrice} />
              <div className={styles.metaGrid}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}><DollarSign size={12} style={{ verticalAlign: 'middle' }} /> Volume</span>
                  <span className={styles.metaValue}>{formatCurrency(market.totalVolume, true)}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}><Droplets size={12} style={{ verticalAlign: 'middle' }} /> Liquidity</span>
                  <span className={styles.metaValue}>{formatCurrency(market.liquidity, true)}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}><Users size={12} style={{ verticalAlign: 'middle' }} /> Holders</span>
                  <span className={styles.metaValue}>{market.holdersCount}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Ends</span>
                  <span className={styles.metaValue}>{formatTimeRemaining(market.endDate)}</span>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardTitle}>About this market</div>
              <p className={styles.description}>{market.description}</p>
            </div>

            <ProbabilityChart data={market.priceHistory} />

            <div className={styles.chartGrid}>
              <PriceHistoryChart data={market.priceHistory} />
              <VolumeChart data={market.volumeHistory} />
            </div>

            {holders && <HoldersList holders={holders} />}
            {activity && <ActivityFeed activities={activity} />}

            <div className={styles.card}>
              <div className={styles.cardTitle}><Gavel size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Rules</div>
              <p className={styles.rulesText}>{market.rules}</p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardTitle}>Resolution Source</div>
              <p className={styles.description} style={{ marginBottom: 8 }}>Method: {resolutionLabel}</p>
              <a className={styles.sourceLink} href={market.resolutionSource} target="_blank" rel="noreferrer">
                {market.resolutionSource} <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
              </a>
              <p className={styles.description} style={{ marginTop: 8 }}>Resolves on {formatDate(market.endDate)}</p>
            </div>
          </div>

          <div>
            <TradePanel market={market} initialSide={initialSide} />
          </div>
        </div>
      </div>
    </div>
  )
}
