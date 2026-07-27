import type { LeaderboardUser, LeaderboardCategory } from '@/types/user'
import { MOCK_LEADERBOARD } from '@/utils/mockData'
import { delay } from './delay'

export const LeaderboardService = {
  async getLeaderboard(category: LeaderboardCategory): Promise<LeaderboardUser[]> {
    const sorted = [...MOCK_LEADERBOARD]
    switch (category) {
      case 'top_traders':
        sorted.sort((a, b) => b.totalVolume - a.totalVolume)
        break
      case 'top_liquidity':
        sorted.sort((a, b) => b.liquidityProvided - a.liquidityProvided)
        break
      case 'highest_roi':
        sorted.sort((a, b) => b.roi - a.roi)
        break
      case 'most_accurate':
        sorted.sort((a, b) => b.accuracy - a.accuracy)
        break
    }
    sorted.forEach((u, i) => (u.rank = i + 1))
    return delay(sorted, 400)
  },
}
