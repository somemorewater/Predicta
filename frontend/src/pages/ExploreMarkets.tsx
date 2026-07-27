import { Flame, Clock, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { SearchBar, Dropdown, MarketCardSkeleton, EmptyState, Pagination } from '@/components/common'
import { MarketCard } from '@/components/market/MarketCard'
import { CategoryList } from '@/components/market/CategoryList'
import { useMarkets, useTrendingMarkets, useClosingSoonMarkets, useRecentMarkets } from '@/hooks/useMarkets'
import { useMarketStore } from '@/store/marketStore'
import { useDebounce } from '@/hooks/useDebounce'
import styles from './ExploreMarkets.module.css'

const SORT_OPTIONS = [
  { label: 'Volume', value: 'volume' },
  { label: 'Liquidity', value: 'liquidity' },
  { label: 'Newest', value: 'newest' },
  { label: 'Closing Soon', value: 'closing_soon' },
]

const PAGE_SIZE = 12

export function ExploreMarkets() {
  const { filters, setSearch, setCategory, setSortBy } = useMarketStore()
  const debouncedSearch = useDebounce(filters.search, 300)
  const [page, setPage] = useState(1)

  const { data: markets, isLoading } = useMarkets({ ...filters, search: debouncedSearch })
  const { data: trending } = useTrendingMarkets()
  const { data: closingSoon } = useClosingSoonMarkets()
  const { data: recent } = useRecentMarkets()

  const totalPages = markets ? Math.ceil(markets.length / PAGE_SIZE) : 1
  const pageMarkets = markets?.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>Explore Markets</h1>
        <p className={styles.desc}>Discover and trade on prediction markets across every category.</p>
      </div>

      {trending && trending.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <Flame size={18} color="var(--warn-color)" />
            <span className={styles.sectionTitle}>Trending</span>
          </div>
          <div className={styles.scrollRow}>
            {trending.map((m) => <MarketCard key={m.id} market={m} />)}
          </div>
        </div>
      )}

      {closingSoon && closingSoon.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <Clock size={18} color="var(--no-color)" />
            <span className={styles.sectionTitle}>Closing Soon</span>
          </div>
          <div className={styles.scrollRow}>
            {closingSoon.map((m) => <MarketCard key={m.id} market={m} />)}
          </div>
        </div>
      )}

      {recent && recent.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <Sparkles size={18} color="var(--accent)" />
            <span className={styles.sectionTitle}>Recently Created</span>
          </div>
          <div className={styles.scrollRow}>
            {recent.map((m) => <MarketCard key={m.id} market={m} />)}
          </div>
        </div>
      )}

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>All Markets</span>
        </div>
        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <SearchBar value={filters.search} onChange={(v) => { setSearch(v); setPage(1) }} />
          </div>
          <Dropdown label="Sort" options={SORT_OPTIONS} value={filters.sortBy} onChange={(v) => setSortBy(v as typeof filters.sortBy)} />
        </div>
        <CategoryList active={filters.category} onChange={(c) => { setCategory(c); setPage(1) }} />

        <div className={styles.grid} style={{ marginTop: 'var(--space-6)' }}>
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <MarketCardSkeleton key={i} />)
            : pageMarkets?.map((m) => <MarketCard key={m.id} market={m} />)}
        </div>

        {!isLoading && markets?.length === 0 && (
          <EmptyState title="No markets found" description="Try adjusting your search or filters." />
        )}

        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  )
}
