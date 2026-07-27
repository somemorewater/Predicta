import { NavLink } from 'react-router-dom'
import { TrendingUp, Sun, Moon, Bell, Menu } from 'lucide-react'
import { WalletButton } from '@/components/wallet/WalletButton'
import { useUIStore } from '@/store/uiStore'
import styles from './Navbar.module.css'
import clsx from 'clsx'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/create', label: 'Create' },
  { to: '/leaderboard', label: 'Leaderboard' },
]

export function Navbar() {
  const theme = useUIStore((s) => s.theme)
  const toggleTheme = useUIStore((s) => s.toggleTheme)
  const sidebarOpen = useUIStore((s) => s.sidebarOpen)
  const setSidebarOpen = useUIStore((s) => s.setSidebarOpen)

  return (
    <header className={styles.navbar}>
      <div className={clsx('container', styles.inner)}>
        <div className={styles.left}>
          <NavLink to="/" className={styles.logo}>
            <span className={styles.logoIcon}><TrendingUp size={18} /></span>
            Predicta
          </NavLink>
          <nav className={styles.links}>
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => clsx(styles.link, isActive && styles.linkActive)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className={styles.right}>
          <button className={styles.iconBtn} onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <NavLink to="/settings" className={styles.iconBtn} aria-label="Notifications">
            <Bell size={17} />
            <span className={styles.dot} />
          </NavLink>
          <WalletButton />
          <button className={styles.mobileToggle} onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle menu">
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  )
}
