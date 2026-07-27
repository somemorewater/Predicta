import { useQuery } from '@tanstack/react-query'
import { LeaderboardService } from '@/services/leaderboardService'
import type { LeaderboardCategory } from '@/types/user'

export function useLeaderboard(category: LeaderboardCategory) {
  return useQuery({
    queryKey: ['leaderboard', category],
    queryFn: () => LeaderboardService.getLeaderboard(category),
  })
}
