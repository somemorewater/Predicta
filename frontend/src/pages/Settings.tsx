import { useState } from 'react'
import clsx from 'clsx'
import { Sun, Moon, Bell, Wallet, Globe, Shield, User } from 'lucide-react'
import { Select, Button } from '@/components/common'
import { useUIStore } from '@/store/uiStore'
import { useNotificationStore } from '@/store/notificationStore'
import { useWalletStore } from '@/store/walletStore'
import { truncateAddress } from '@/utils/format'
import styles from './Settings.module.css'

const SECTIONS = [
  { value: 'appearance', label: 'Appearance', icon: Sun },
  { value: 'notifications', label: 'Notifications', icon: Bell },
  { value: 'wallet', label: 'Wallet Preferences', icon: Wallet },
  { value: 'language', label: 'Language', icon: Globe },
  { value: 'security', label: 'Security', icon: Shield },
]

const LANGUAGES = [
  { label: 'English', value: 'en' },
  { label: 'Español', value: 'es' },
  { label: 'Français', value: 'fr' },
  { label: '中文', value: 'zh' },
  { label: '日本語', value: 'ja' },
]

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button className={clsx(styles.toggle, on && styles.toggleOn)} onClick={() => onChange(!on)} role="switch" aria-checked={on}>
      <span className={clsx(styles.toggleKnob, on && styles.toggleKnobOn)} />
    </button>
  )
}

export function Settings() {
  const [section, setSection] = useState('appearance')
  const theme = useUIStore((s) => s.theme)
  const setTheme = useUIStore((s) => s.setTheme)
  const addToast = useNotificationStore((s) => s.addToast)
  const { connected, address, disconnect } = useWalletStore()

  const [notifications, setNotifications] = useState({
    priceAlerts: true,
    marketResolution: true,
    tradeConfirmations: true,
    marketing: false,
  })
  const [walletPrefs, setWalletPrefs] = useState({ autoConnect: true, slippage: 2 })
  const [security, setSecurity] = useState({ twoFactor: false, txConfirm: true })
  const [language, setLanguage] = useState('en')

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>Settings</h1>
      </div>

      <div className={styles.layout}>
        <nav className={styles.nav}>
          {SECTIONS.map((s) => (
            <button
              key={s.value}
              className={clsx(styles.navItem, section === s.value && styles.navItemActive)}
              onClick={() => setSection(s.value)}
            >
              <s.icon size={16} /> {s.label}
            </button>
          ))}
        </nav>

        <div className={styles.section}>
          {section === 'appearance' && (
            <div className={styles.card}>
              <div className={styles.cardTitle}>Theme</div>
              <div className={styles.cardDesc}>Choose how Predicta looks to you.</div>
              <div className={styles.themeOptions}>
                <div className={clsx(styles.themeCard, theme === 'dark' && styles.themeCardActive)} onClick={() => setTheme('dark')}>
                  <Moon size={20} /> Dark
                </div>
                <div className={clsx(styles.themeCard, theme === 'light' && styles.themeCardActive)} onClick={() => setTheme('light')}>
                  <Sun size={20} /> Light
                </div>
              </div>
            </div>
          )}

          {section === 'notifications' && (
            <div className={styles.card}>
              <div className={styles.cardTitle}>Notification Preferences</div>
              <div className={styles.cardDesc}>Choose what you want to be notified about.</div>
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Price Alerts</div><div className={styles.rowDesc}>Get notified on significant price moves in your positions</div></div>
                <Toggle on={notifications.priceAlerts} onChange={(v) => setNotifications((n) => ({ ...n, priceAlerts: v }))} />
              </div>
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Market Resolution</div><div className={styles.rowDesc}>Get notified when a market you hold resolves</div></div>
                <Toggle on={notifications.marketResolution} onChange={(v) => setNotifications((n) => ({ ...n, marketResolution: v }))} />
              </div>
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Trade Confirmations</div><div className={styles.rowDesc}>Get notified when your trades are filled</div></div>
                <Toggle on={notifications.tradeConfirmations} onChange={(v) => setNotifications((n) => ({ ...n, tradeConfirmations: v }))} />
              </div>
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Marketing Emails</div><div className={styles.rowDesc}>Product updates and promotions</div></div>
                <Toggle on={notifications.marketing} onChange={(v) => setNotifications((n) => ({ ...n, marketing: v }))} />
              </div>
            </div>
          )}

          {section === 'wallet' && (
            <div className={styles.card}>
              <div className={styles.cardTitle}>Wallet</div>
              <div className={styles.cardDesc}>Manage your connected wallet and preferences.</div>
              {connected && address ? (
                <div className={styles.row} style={{ borderTop: 'none', paddingTop: 0 }}>
                  <div>
                    <div className={styles.rowLabel}><User size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />{truncateAddress(address, 6)}</div>
                    <div className={styles.rowDesc}>Currently connected</div>
                  </div>
                  <Button variant="danger" size="sm" onClick={() => { disconnect(); addToast('Wallet disconnected', 'info') }}>Disconnect</Button>
                </div>
              ) : (
                <div className={styles.rowDesc}>No wallet connected.</div>
              )}
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Auto-connect</div><div className={styles.rowDesc}>Automatically reconnect your last used wallet</div></div>
                <Toggle on={walletPrefs.autoConnect} onChange={(v) => setWalletPrefs((p) => ({ ...p, autoConnect: v }))} />
              </div>
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Slippage Tolerance</div><div className={styles.rowDesc}>Maximum acceptable price slippage per trade</div></div>
                <Select
                  options={[{ label: '0.5%', value: '0.5' }, { label: '1%', value: '1' }, { label: '2%', value: '2' }, { label: '5%', value: '5' }]}
                  value={String(walletPrefs.slippage)}
                  onChange={(e) => setWalletPrefs((p) => ({ ...p, slippage: Number(e.target.value) }))}
                  style={{ width: 100 }}
                />
              </div>
            </div>
          )}

          {section === 'language' && (
            <div className={styles.card}>
              <div className={styles.cardTitle}>Language</div>
              <div className={styles.cardDesc}>Choose your preferred display language.</div>
              <Select options={LANGUAGES} value={language} onChange={(e) => setLanguage(e.target.value)} />
            </div>
          )}

          {section === 'security' && (
            <div className={styles.card}>
              <div className={styles.cardTitle}>Security</div>
              <div className={styles.cardDesc}>Protect your account and transactions.</div>
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Two-Factor Authentication</div><div className={styles.rowDesc}>Add an extra layer of security to your account</div></div>
                <Toggle on={security.twoFactor} onChange={(v) => setSecurity((s) => ({ ...s, twoFactor: v }))} />
              </div>
              <div className={styles.row}>
                <div><div className={styles.rowLabel}>Transaction Confirmation</div><div className={styles.rowDesc}>Require explicit confirmation before every trade</div></div>
                <Toggle on={security.txConfirm} onChange={(v) => setSecurity((s) => ({ ...s, txConfirm: v }))} />
              </div>
            </div>
          )}

          <Button onClick={() => addToast('Settings saved', 'success')} style={{ alignSelf: 'flex-start' }}>Save Changes</Button>
        </div>
      </div>
    </div>
  )
}
