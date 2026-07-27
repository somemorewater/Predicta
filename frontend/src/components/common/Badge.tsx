import type { ReactNode } from 'react'
import clsx from 'clsx'
import styles from './Badge.module.css'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'accent' | 'yes' | 'no' | 'warn'
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return <span className={clsx(styles.badge, styles[variant])}>{children}</span>
}
