import { AlertOctagon } from 'lucide-react'
import { EmptyState } from './EmptyState'
import { Button } from './Button'

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
}

export function ErrorState({ title = 'Something went wrong', description = 'We couldn\'t load this data. Please try again.', onRetry }: ErrorStateProps) {
  return (
    <EmptyState
      icon={<AlertOctagon size={24} />}
      title={title}
      description={description}
      action={onRetry ? <Button variant="secondary" size="sm" onClick={onRetry}>Try again</Button> : undefined}
    />
  )
}
