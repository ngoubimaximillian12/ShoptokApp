import { useState } from 'react'
import { Gift, Trophy, Star, Zap, ShoppingBag, Video, Users, TrendingUp } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

export default function Rewards() {
  const [userPoints, setUserPoints] = useState(2450)
  const [selectedReward, setSelectedReward] = useState<string | null>(null)

  const tiers = [
    { name: 'Bronze', minPoints: 0, color: 'text-orange-700 bg-orange-100' },
    { name: 'Silver', minPoints: 1000, color: 'text-gray-700 bg-gray-200' },
    { name: 'Gold', minPoints: 5000, color: 'text-yellow-700 bg-yellow-100' },
    { name: 'Platinum', minPoints: 10000, color: 'text-purple-700 bg-purple-100' }
  ]

  const currentTier = tiers.filter(t => userPoints >= t.minPoints).pop() || tiers[0]
  const nextTier = tiers.find(t => t.minPoints > userPoints)
  const progressToNext = nextTier ? ((userPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100 : 100

  const rewards = [
    { id: '1', name: '$5 Off Coupon', points: 500, icon: Gift, description: 'Save $5 on your next purchase' },
    { id: '2', name: '$10 Off Coupon', points: 1000, icon: Gift, description: 'Save $10 on your next purchase' },
    { id: '3', name: 'Free Shipping', points: 750, icon: ShoppingBag, description: 'Free shipping on any order' },
    { id: '4', name: 'VIP Badge', points: 2000, icon: Trophy, description: 'Show off your VIP status' },
    { id: '5', name: '$25 Gift Card', points: 2500, icon: Gift, description: 'Redeem for any product' },
    { id: '6', name: 'Premium Features', points: 3000, icon: Star, description: '30 days premium access' }
  ]

  const activities = [
    { id: '1', action: 'First Purchase', points: 100, icon: ShoppingBag, date: '2024-01-15', completed: true },
    { id: '2', action: 'Posted a Video', points: 50, icon: Video, date: '2024-01-14', completed: true },
    { id: '3', action: 'Referred a Friend', points: 200, icon: Users, date: '2024-01-12', completed: true },
    { id: '4', action: 'Product Review', points: 25, icon: Star, date: '2024-01-10', completed: true }
  ]

  const earnMoreWays = [
    { title: 'Make a Purchase', points: '100', icon: ShoppingBag, action: '/products' },
    { title: 'Post a Video', points: '50', icon: Video, action: '/upload' },
    { title: 'Write a Review', points: '25', icon: Star, action: '/orders' },
    { title: 'Refer Friends', points: '200', icon: Users, action: '/profile/edit' },
    { title: 'Complete Challenges', points: '500', icon: TrendingUp, action: '/challenges' },
    { title: 'Daily Login', points: '10', icon: Zap, action: '/' }
  ]

  const handleRedeem = (reward: typeof rewards[0]) => {
    if (userPoints >= reward.points) {
      setUserPoints(userPoints - reward.points)
      toast.success(`${reward.name} redeemed successfully!`)
      setSelectedReward(null)
    } else {
      toast.error(`Not enough points! Need ${reward.points - userPoints} more points.`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Rewards Center</h1>
          <p className="text-gray-600">Earn points and redeem amazing rewards</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-primary-600">{userPoints.toLocaleString()}</h2>
                  <p className="text-gray-600">Available Points</p>
                </div>
                <div className={`px-4 py-2 rounded-lg ${currentTier.color} font-bold`}>
                  {currentTier.name} Tier
                </div>
              </div>

              {nextTier && (
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress to {nextTier.name}</span>
                    <span className="font-semibold">{Math.round(progressToNext)}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-pink-500 transition-all"
                      style={{ width: `${progressToNext}%` }}
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    {nextTier.minPoints - userPoints} points until {nextTier.name}
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-bold mb-6">Available Rewards</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {rewards.map((reward) => {
                  const Icon = reward.icon
                  const canAfford = userPoints >= reward.points
                  return (
                    <div
                      key={reward.id}
                      className={`p-4 border-2 rounded-lg ${
                        canAfford ? 'border-primary-200 hover:border-primary-400' : 'border-gray-200 opacity-60'
                      } transition-colors cursor-pointer`}
                      onClick={() => canAfford && setSelectedReward(reward.id)}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold mb-1">{reward.name}</h4>
                          <p className="text-sm text-gray-600">{reward.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-primary-600 font-bold">{reward.points} points</span>
                        {canAfford && (
                          <Button size="sm" onClick={() => handleRedeem(reward)}>
                            Redeem
                          </Button>
                        )}
                        {!canAfford && (
                          <span className="text-sm text-gray-500">
                            Need {reward.points - userPoints} more
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {activities.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <Icon className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold">{activity.action}</p>
                          <p className="text-sm text-gray-600">{activity.date}</p>
                        </div>
                      </div>
                      <span className="text-green-600 font-bold">+{activity.points} pts</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold mb-4">Earn More Points</h3>
              <div className="space-y-3">
                {earnMoreWays.map((way) => {
                  const Icon = way.icon
                  return (
                    <Button
                      key={way.title}
                      variant="outline"
                      className="w-full justify-between"
                      onClick={() => window.location.href = way.action}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span>{way.title}</span>
                      </div>
                      <span className="text-primary-600 font-bold">+{way.points}</span>
                    </Button>
                  )
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-50 to-pink-50 rounded-xl p-6">
              <h3 className="font-bold mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-gray-700">
                Complete daily challenges to earn bonus points faster! Visit the Challenges page to get started.
              </p>
              <Button className="w-full mt-4" onClick={() => window.location.href = '/challenges'}>
                View Challenges
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
