import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import clsx from 'clsx'
import { useUIStore } from '@/store/uiStore'
import styles from './Sidebar.module.css'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/create', label: 'Create Market' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/settings', label: 'Settings' },
]

export function Sidebar() {
  const open = useUIStore((s) => s.sidebarOpen)
  const setOpen = useUIStore((s) => s.setSidebarOpen)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className={styles.overlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            className={styles.sidebar}
            initial={{ x: 280 }}
            animate={{ x: 0 }}
            exit={{ x: 280 }}
            transition={{ type: 'tween', duration: 0.22 }}
          >
            <button className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => clsx(styles.link, isActive && styles.linkActive)}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
