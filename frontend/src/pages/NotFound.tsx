import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/common'
import styles from './NotFound.module.css'

export function NotFound() {
  const navigate = useNavigate()
  return (
    <div className={styles.wrap}>
      <div className={styles.code}>404</div>
      <div className={styles.title}>Page not found</div>
      <p className={styles.desc}>The page you're looking for doesn't exist or has been moved.</p>
      <Button onClick={() => navigate('/')}>Back to Home</Button>
    </div>
  )
}
