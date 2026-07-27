import { useState } from 'react'
import type { ReactNode } from 'react'
import styles from './Tooltip.module.css'

interface TooltipProps {
  content: string
  children: ReactNode
}

export function Tooltip({ content, children }: TooltipProps) {
  const [show, setShow] = useState(false)
  return (
    <span className={styles.wrap} onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && <span className={styles.tooltip} role="tooltip">{content}</span>}
    </span>
  )
}
