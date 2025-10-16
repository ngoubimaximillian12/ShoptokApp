import { Trophy, TrendingUp, Medal } from 'lucide-react'
import Avatar from '../../components/common/Avatar'

const mockLeaderboard = [
  { id: 1, username: 'fashionista_jane', points: 12500, change: 'up', rank: 1 },
  { id: 2, username: 'style_guru_mike', points: 11800, change: 'up', rank: 2 },
  { id: 3, username: 'trendsetter_sarah', points: 10200, change: 'down', rank: 3 },
  { id: 4, username: 'shopaholic_alex', points: 9500, change: 'up', rank: 4 },
  { id: 5, username: 'fashion_lover_emma', points: 8900, change: 'up', rank: 5 },
  { id: 6, username: 'style_icon_james', points: 8200, change: 'down', rank: 6 },
  { id: 7, username: 'trendy_taylor', points: 7500, change: 'up', rank: 7 },
  { id: 8, username: 'chic_charlie', points: 6800, change: 'down', rank: 8 },
]

export default function Leaderboards() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <h1 className="text-3xl font-bold">Leaderboard</h1>
          </div>
          <p className="text-gray-600">Top shoppers this month</p>
        </div>

        {/* Top 3 */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {mockLeaderboard.slice(0, 3).map((user, index) => (
            <div
              key={user.id}
              className={`bg-white rounded-lg p-4 text-center ${
                index === 0 ? 'ring-2 ring-yellow-400' : ''
              }`}
            >
              <div className="relative inline-block mb-3">
                <Avatar src={`https://i.pravatar.cc/150?img=${user.id}`} size="xl" />
                <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center ${
                  index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-gray-300' : 'bg-amber-600'
                }`}>
                  <Medal className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="font-bold mb-1">@{user.username}</h3>
              <p className="text-2xl font-bold text-primary-600">{user.points.toLocaleString()}</p>
              <p className="text-sm text-gray-500">points</p>
            </div>
          ))}
        </div>

        {/* Full Leaderboard */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Points</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockLeaderboard.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="font-bold text-lg">#{user.rank}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar src={`https://i.pravatar.cc/150?img=${user.id}`} size="md" />
                        <span className="font-medium">@{user.username}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-primary-600">{user.points.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center gap-1 ${
                        user.change === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <TrendingUp className={`w-4 h-4 ${user.change === 'down' && 'transform rotate-180'}`} />
                        <span className="text-sm font-medium">{Math.floor(Math.random() * 10) + 1}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
