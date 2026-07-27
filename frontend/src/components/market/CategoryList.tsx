import clsx from 'clsx'
import type { MarketCategory } from '@/types/market'
import styles from './CategoryList.module.css'

const CATEGORIES: (MarketCategory | 'All')[] = [
  'All', 'Crypto', 'Politics', 'Sports', 'Technology', 'Economics', 'Entertainment', 'Science', 'Culture',
]

interface CategoryListProps {
  active: MarketCategory | 'All'
  onChange: (category: MarketCategory | 'All') => void
}

export function CategoryList({ active, onChange }: CategoryListProps) {
  return (
    <div className={styles.list}>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          className={clsx(styles.chip, active === cat && styles.active)}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
