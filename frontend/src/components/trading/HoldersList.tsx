import type { MarketHolder } from '@/types/market'
import { truncateAddress, formatNumber } from '@/utils/format'
import styles from './HoldersList.module.css'

interface HoldersListProps {
  holders: MarketHolder[]
}

export function HoldersList({ holders }: HoldersListProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>Top Holders</div>
      <div className={styles.list}>
        {holders.slice(0, 10).map((h, i) => (
          <div className={styles.row} key={h.address}>
            <span className={styles.rank}>#{i + 1}</span>
            <span className={styles.addr}>{truncateAddress(h.address)}</span>
            <div className={styles.shares}>
              <span className="text-yes">{formatNumber(h.yesShares)}</span>
              <span className="text-no">{formatNumber(h.noShares)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
