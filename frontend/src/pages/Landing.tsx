import { useNavigate } from 'react-router-dom'
import { Sparkles, ArrowRight, TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button, StatsCard, MarketCardSkeleton } from '@/components/common'
import { MarketCard } from '@/components/market/MarketCard'
import { useFeaturedMarkets } from '@/hooks/useMarkets'
import { formatCurrency } from '@/utils/format'
import styles from './Landing.module.css'

const HOW_IT_WORKS = [
  { title: 'Connect Your Wallet', desc: 'Link Phantom, Solflare, or Backpack in seconds. No KYC, no waiting — start trading immediately.' },
  { title: 'Pick a Market & Trade', desc: 'Browse markets on crypto, politics, sports, and more. Buy YES or NO shares based on your prediction.' },
  { title: 'Claim Your Payout', desc: 'When a market resolves, winning shares settle instantly at $1 each — paid directly to your wallet.' },
]

export function Landing() {
  const navigate = useNavigate()
  const { data: featured, isLoading } = useFeaturedMarkets()

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className="container">
          <motion.div
            className={styles.heroInner}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className={styles.badge}><Sparkles size={14} /> Now live on Solana Devnet</span>
            <h1 className={styles.heroTitle}>Trade the future.<br /><span>On-chain</span> prediction markets.</h1>
            <p className={styles.heroDesc}>
              Buy and sell shares on the outcomes of real-world events — crypto, politics, sports, and more — with instant settlement powered by Solana.
            </p>
            <div className={styles.heroActions}>
              <Button size="lg" icon={<ArrowRight size={18} />} onClick={() => navigate('/explore')}>Explore Markets</Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/create')}>Create a Market</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.statsGrid}>
            <StatsCard label="Total Volume" value={formatCurrency(48200000, true)} icon={<DollarSign size={18} />} change={12.4} changeLabel="this week" />
            <StatsCard label="Active Markets" value="1,284" icon={<BarChart3 size={18} />} change={4.1} changeLabel="this week" />
            <StatsCard label="Total Traders" value="62,910" icon={<Users size={18} />} change={8.7} changeLabel="this week" />
            <StatsCard label="Liquidity Locked" value={formatCurrency(9800000, true)} icon={<TrendingUp size={18} />} change={-2.3} changeLabel="this week" />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Markets</h2>
            <button className={styles.viewAll} onClick={() => navigate('/explore')}>View all <ArrowRight size={15} /></button>
          </div>
          <div className={styles.grid}>
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => <MarketCardSkeleton key={i} />)
              : featured?.slice(0, 6).map((m) => <MarketCard key={m.id} market={m} />)}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>How It Works</h2>
          </div>
          <div className={styles.howGrid}>
            {HOW_IT_WORKS.map((step, i) => (
              <div className={styles.howCard} key={step.title}>
                <span className={styles.howNumber}>{i + 1}</span>
                <span className={styles.howTitle}>{step.title}</span>
                <span className={styles.howDesc}>{step.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <div className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>Ready to make your first trade?</h2>
          <p className={styles.ctaDesc}>Connect your wallet and start trading on prediction markets today.</p>
          <Button size="lg" icon={<ArrowRight size={18} />} onClick={() => navigate('/explore')}>Get Started</Button>
        </div>
      </section>
    </div>
  )
}
