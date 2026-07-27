import { TrendingUp, Github, Twitter, MessageCircle } from 'lucide-react'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brand}>
              <span className={styles.logoIcon}><TrendingUp size={16} /></span>
              Predicta
            </div>
            <p className={styles.desc}>
              Decentralized prediction markets built on Solana. Trade on the outcomes of real-world events with instant, low-cost settlement.
            </p>
          </div>
          <div>
            <div className={styles.colTitle}>Product</div>
            <a className={styles.colLink} href="#">Explore Markets</a>
            <a className={styles.colLink} href="#">Create Market</a>
            <a className={styles.colLink} href="#">Leaderboard</a>
            <a className={styles.colLink} href="#">Documentation</a>
          </div>
          <div>
            <div className={styles.colTitle}>Company</div>
            <a className={styles.colLink} href="#">About</a>
            <a className={styles.colLink} href="#">Blog</a>
            <a className={styles.colLink} href="#">Careers</a>
            <a className={styles.colLink} href="#">Brand Kit</a>
          </div>
          <div>
            <div className={styles.colTitle}>Legal</div>
            <a className={styles.colLink} href="#">Terms of Service</a>
            <a className={styles.colLink} href="#">Privacy Policy</a>
            <a className={styles.colLink} href="#">Risk Disclosure</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© 2026 Predicta. Built on Solana. Not financial advice.</span>
          <div className={styles.social}>
            <a className={styles.socialIcon} href="#" aria-label="Twitter"><Twitter size={16} /></a>
            <a className={styles.socialIcon} href="#" aria-label="Discord"><MessageCircle size={16} /></a>
            <a className={styles.socialIcon} href="#" aria-label="Github"><Github size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
