import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { VolumePoint } from '@/types/market'
import { formatDate, formatCurrency } from '@/utils/format'
import styles from './ProbabilityChart.module.css'

interface VolumeChartProps {
  data: VolumePoint[]
}

export function VolumeChart({ data }: VolumeChartProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.title}>Volume</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis dataKey="timestamp" tickFormatter={(t) => formatDate(t)} stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} minTickGap={40} />
          <YAxis tickFormatter={(v) => formatCurrency(v, true)} stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} width={50} />
          <Tooltip
            contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: 12 }}
            labelFormatter={(t) => formatDate(t as number)}
            formatter={(value: number) => [formatCurrency(value), 'Volume']}
          />
          <Bar dataKey="volume" fill="var(--accent)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
