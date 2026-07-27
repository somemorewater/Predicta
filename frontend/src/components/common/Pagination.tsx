import { ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'
import styles from './Pagination.module.css'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages: (number | 'ellipsis')[] = []
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) {
      pages.push(i)
    } else if (pages[pages.length - 1] !== 'ellipsis') {
      pages.push('ellipsis')
    }
  }

  return (
    <div className={styles.wrap}>
      <button className={styles.btn} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <ChevronLeft size={16} />
      </button>
      {pages.map((p, i) =>
        p === 'ellipsis' ? (
          <span key={`e-${i}`} className={styles.ellipsis}>…</span>
        ) : (
          <button
            key={p}
            className={clsx(styles.btn, p === page && styles.active)}
            onClick={() => onChange(p)}
            aria-current={p === page}
          >
            {p}
          </button>
        )
      )}
      <button className={styles.btn} disabled={page === totalPages} onClick={() => onChange(page + 1)} aria-label="Next page">
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
