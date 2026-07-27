import styles from './ProbabilityBar.module.css'

interface ProbabilityBarProps {
  yesPrice: number
}

export function ProbabilityBar({ yesPrice }: ProbabilityBarProps) {
  const pct = Math.round(yesPrice * 100)
  return (
    <div className={styles.wrap}>
      <div className={styles.labels}>
        <span className="text-yes">Yes {pct}%</span>
        <span className="text-no">No {100 - pct}%</span>
      </div>
      <div className={styles.bar}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
