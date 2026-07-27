import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import type { AllocationSlice } from '@/types/portfolio'
import { formatCurrency } from '@/utils/format'
import styles from './AllocationChart.module.css'

const COLORS = ['#7c5cff', '#17c987', '#ff5c72', '#ffb020', '#4cc9f0', '#f72585', '#4361ee', '#06d6a0']

interface AllocationChartProps {
  data: AllocationSlice[]
}

export function AllocationChart({ data }: AllocationChartProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.title}>Portfolio Allocation</div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="category" innerRadius={55} outerRadius={85} paddingAngle={3}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: 12 }}
            formatter={(value: number) => formatCurrency(value)}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className={styles.legend}>
        {data.map((slice, i) => (
          <div className={styles.legendRow} key={slice.category}>
            <span className={styles.swatch} style={{ background: COLORS[i % COLORS.length] }} />
            <span className={styles.legendLabel}>{slice.category}</span>
            <span className={styles.legendValue}>{slice.percent.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
