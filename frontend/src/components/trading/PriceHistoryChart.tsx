import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import type { PricePoint } from '@/types/market'
import { formatDate } from '@/utils/format'
import styles from './ProbabilityChart.module.css'

interface PriceHistoryChartProps {
  data: PricePoint[]
}

export function PriceHistoryChart({ data }: PriceHistoryChartProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>Price History</span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis dataKey="timestamp" tickFormatter={(t) => formatDate(t)} stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} minTickGap={40} />
          <YAxis domain={[0, 1]} tickFormatter={(v) => `${(v * 100).toFixed(0)}¢`} stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} width={40} />
          <Tooltip
            contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: 12 }}
            labelFormatter={(t) => formatDate(t as number)}
            formatter={(value: number, name: string) => [`${(value * 100).toFixed(1)}¢`, name]}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="yesPrice" name="YES" stroke="var(--yes-color)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="noPrice" name="NO" stroke="var(--no-color)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
