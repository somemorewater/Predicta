import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { PricePoint } from '@/types/market'
import { formatDate } from '@/utils/format'
import styles from './ProbabilityChart.module.css'

interface ProbabilityChartProps {
  data: PricePoint[]
}

export function ProbabilityChart({ data }: ProbabilityChartProps) {
  const current = data[data.length - 1]?.probability ?? 50

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>Probability History</span>
        <span className={styles.currentValue} style={{ color: 'var(--yes-color)' }}>{current.toFixed(0)}%</span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="probGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--yes-color)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--yes-color)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(t) => formatDate(t)}
            stroke="var(--text-tertiary)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            minTickGap={40}
          />
          <YAxis domain={[0, 100]} stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: 12 }}
            labelFormatter={(t) => formatDate(t as number)}
            formatter={(value: number) => [`${value.toFixed(1)}%`, 'Probability']}
          />
          <Area type="monotone" dataKey="probability" stroke="var(--yes-color)" strokeWidth={2} fill="url(#probGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
