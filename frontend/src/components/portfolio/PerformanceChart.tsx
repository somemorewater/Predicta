import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { PortfolioPerformancePoint } from '@/types/portfolio'
import { formatDate, formatCurrency } from '@/utils/format'

interface PerformanceChartProps {
  data: PortfolioPerformancePoint[]
}

export function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="perfGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
        <XAxis dataKey="timestamp" tickFormatter={(t) => formatDate(t)} stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} minTickGap={50} />
        <YAxis tickFormatter={(v) => formatCurrency(v, true)} stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} width={54} />
        <Tooltip
          contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-color)', borderRadius: 8, fontSize: 12 }}
          labelFormatter={(t) => formatDate(t as number)}
          formatter={(value: number) => [formatCurrency(value), 'Value']}
        />
        <Area type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={2} fill="url(#perfGradient)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
