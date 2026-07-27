import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ImagePlus, Sparkles } from 'lucide-react'
import { Input, Textarea } from '@/components/common/Input'
import { Select } from '@/components/common/Select'
import { Button } from '@/components/common/Button'
import { MarketService } from '@/services/marketService'
import { useWalletStore } from '@/store/walletStore'
import { useUIStore } from '@/store/uiStore'
import { useNotificationStore } from '@/store/notificationStore'
import { EmptyState } from '@/components/common/EmptyState'
import { Wallet } from 'lucide-react'
import styles from './CreateMarket.module.css'

const CATEGORY_OPTIONS = [
  { label: 'Crypto', value: 'Crypto' },
  { label: 'Politics', value: 'Politics' },
  { label: 'Sports', value: 'Sports' },
  { label: 'Technology', value: 'Technology' },
  { label: 'Economics', value: 'Economics' },
  { label: 'Entertainment', value: 'Entertainment' },
  { label: 'Science', value: 'Science' },
  { label: 'Culture', value: 'Culture' },
]

const RESOLUTION_OPTIONS = [
  { label: 'Oracle Feed', value: 'oracle' },
  { label: 'Community Vote', value: 'community_vote' },
  { label: 'Admin Resolved', value: 'admin_resolved' },
]

const schema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters').max(140, 'Title must be under 140 characters'),
  description: z.string().min(30, 'Description must be at least 30 characters').max(2000),
  category: z.enum(['Crypto', 'Politics', 'Sports', 'Technology', 'Economics', 'Entertainment', 'Science', 'Culture']),
  bannerUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  endDate: z.string().min(1, 'End date is required').refine((v) => new Date(v).getTime() > Date.now(), {
    message: 'End date must be in the future',
  }),
  initialLiquidity: z.coerce.number().min(100, 'Minimum initial liquidity is 100 USDC').max(1000000),
  resolutionMethod: z.enum(['oracle', 'community_vote', 'admin_resolved']),
  resolutionSource: z.string().min(5, 'Please provide a resolution source').max(300),
  rules: z.string().min(20, 'Rules must be at least 20 characters').max(2000),
})

type FormValues = z.infer<typeof schema>

export function CreateMarket() {
  const navigate = useNavigate()
  const connected = useWalletStore((s) => s.connected)
  const setWalletModalOpen = useUIStore((s) => s.setWalletModalOpen)
  const addToast = useNotificationStore((s) => s.addToast)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      category: 'Crypto',
      resolutionMethod: 'oracle',
      initialLiquidity: 500,
    },
  })

  const bannerUrl = watch('bannerUrl')

  if (!connected) {
    return (
      <div className="container">
        <EmptyState
          icon={<Wallet size={24} />}
          title="Connect your wallet"
          description="You need to connect a Solana wallet to create a market."
          action={<Button onClick={() => setWalletModalOpen(true)}>Connect Wallet</Button>}
        />
      </div>
    )
  }

  async function onSubmit(values: FormValues) {
    setSubmitting(true)
    try {
      const result = await MarketService.createMarket({
        ...values,
        category: values.category as FormValues['category'],
        resolutionMethod: values.resolutionMethod as FormValues['resolutionMethod'],
      })
      addToast('Market created successfully', 'success')
      navigate(`/market/${result.market.id}`)
    } catch {
      addToast('Failed to create market. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container">
      <div className={styles.header}>
        <h1 className={styles.title}>Create a Market</h1>
        <p className={styles.desc}>Launch a new prediction market backed by on-chain liquidity. All fields are required unless marked optional.</p>
      </div>

      <form className={styles.formWrap} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.card}>
          <Input
            label="Market Title"
            placeholder="Will X happen by Y date?"
            {...register('title')}
            error={errors.title?.message}
          />
          <Textarea
            label="Description"
            placeholder="Describe the context and conditions of this market..."
            rows={4}
            {...register('description')}
            error={errors.description?.message}
          />

          <div className={styles.row}>
            <Controller
              control={control}
              name="category"
              render={({ field }) => (
                <Select label="Category" options={CATEGORY_OPTIONS} {...field} />
              )}
            />
            <Input
              label="End Date"
              type="datetime-local"
              {...register('endDate')}
              error={errors.endDate?.message}
            />
          </div>

          <Input
            label="Banner Image URL (optional)"
            placeholder="https://..."
            icon={<ImagePlus size={16} />}
            {...register('bannerUrl')}
            error={errors.bannerUrl?.message}
          />
          {bannerUrl && <img src={bannerUrl} alt="Banner preview" className={styles.previewImg} onError={(e) => (e.currentTarget.style.display = 'none')} />}

          <div className={styles.divider} />
          <div className={styles.sectionLabel}><Sparkles size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />Liquidity & Resolution</div>

          <div className={styles.row}>
            <Input
              label="Initial Liquidity (USDC)"
              type="number"
              min={100}
              {...register('initialLiquidity')}
              error={errors.initialLiquidity?.message}
            />
            <Controller
              control={control}
              name="resolutionMethod"
              render={({ field }) => (
                <Select label="Resolution Method" options={RESOLUTION_OPTIONS} {...field} />
              )}
            />
          </div>

          <Input
            label="Resolution Source"
            placeholder="https://source-for-resolution-data.com"
            {...register('resolutionSource')}
            error={errors.resolutionSource?.message}
          />
          <Textarea
            label="Rules"
            placeholder="Explain exactly how this market resolves to YES or NO..."
            rows={4}
            {...register('rules')}
            error={errors.rules?.message}
          />

          <Button type="submit" size="lg" loading={submitting}>
            Create Market
          </Button>
        </div>
      </form>
    </div>
  )
}
