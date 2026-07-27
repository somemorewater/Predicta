import { useNavigate } from 'react-router-dom'
import { Clock, Flame } from 'lucide-react'
import type { Market } from '@/types/market'
import { Badge } from '@/components/common'
import { formatCurrency, formatPrice, formatTimeRemaining } from '@/utils/format'
import styles from './MarketCard.module.css'

interface MarketCardProps {
  market: Market
}

export function MarketCard({ market }: MarketCardProps) {
  const navigate = useNavigate()

  function goToTrade(e: React.MouseEvent, side: 'YES' | 'NO') {
    e.stopPropagation()
    navigate(`/market/${market.id}?side=${side}`)
  }

  return (
    <div className={styles.card} onClick={() => navigate(`/market/${market.id}`)} role="button" tabIndex={0}>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={market.image} alt="" loading="lazy" />
        <div className={styles.badges}>
          <Badge variant="accent">{market.category}</Badge>
          {market.trending && <Badge variant="warn"><Flame size={10} /> Trending</Badge>}
        </div>
        <div className={styles.timeChip}>
          <Clock size={11} /> {formatTimeRemaining(market.endDate)}
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.title}>{market.title}</div>
        <div className={styles.metaRow}>
          <span>Vol {formatCurrency(market.totalVolume, true)}</span>
          <span>Liq {formatCurrency(market.liquidity, true)}</span>
        </div>
        <div className={styles.priceRow}>
          <button className={`${styles.priceBtn} ${styles.yesBtn}`} onClick={(e) => goToTrade(e, 'YES')}>
            <span className={styles.priceLabel}>Yes</span>
            <span className={styles.priceValue}>{formatPrice(market.yesPrice)}</span>
          </button>
          <button className={`${styles.priceBtn} ${styles.noBtn}`} onClick={(e) => goToTrade(e, 'NO')}>
            <span className={styles.priceLabel}>No</span>
            <span className={styles.priceValue}>{formatPrice(market.noPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
