import { useState } from 'react'
import { Target, Trophy, Gift, Clock, CheckCircle, Lock } from 'lucide-react'
import Button from '@/components/common/Button'
import { formatNumber } from '@/utils/helpers'
import toast from 'react-hot-toast'

interface Challenge {
  id: string
  title: string
  description: string
  reward: number
  progress: number
  total: number
  completed: boolean
  expiresIn: string
  difficulty: 'easy' | 'medium' | 'hard'
}

export default function Challenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([
    {
      id: '1',
      title: 'First Purchase',
      description: 'Make your first purchase on ShopTok',
      reward: 100,
      progress: 0,
      total: 1,
      completed: false,
      expiresIn: '2 days',
      difficulty: 'easy'
    },
    {
      id: '2',
      title: 'Video Marathon',
      description: 'Watch 10 product videos',
      reward: 50,
      progress: 7,
      total: 10,
      completed: false,
      expiresIn: '1 day',
      difficulty: 'easy'
    },
    {
      id: '3',
      title: 'Social Butterfly',
      description: 'Share 5 products with friends',
      reward: 150,
      progress: 2,
      total: 5,
      completed: false,
      expiresIn: '3 days',
      difficulty: 'medium'
    },
    {
      id: '4',
      title: 'Review Master',
      description: 'Write 3 detailed product reviews',
      reward: 200,
      progress: 1,
      total: 3,
      completed: false,
      expiresIn: '5 days',
      difficulty: 'hard'
    },
    {
      id: '5',
      title: 'Streak Champion',
      description: 'Login for 7 consecutive days',
      reward: 300,
      progress: 4,
      total: 7,
      completed: false,
      expiresIn: '7 days',
      difficulty: 'hard'
    }
  ])

  const claimReward = (id: string) => {
    setChallenges(challenges.map(c => 
      c.id === id ? { ...c, completed: true } : c
    ))
    toast.success('Reward claimed! 🎉')
  }

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700'
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Target className="w-8 h-8 text-primary-600" />
            <h1 className="text-3xl font-bold">Daily Challenges</h1>
          </div>
          <p className="text-gray-600">Complete challenges to earn rewards and climb the leaderboard</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 text-center">
            <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold">{challenges.filter(c => c.completed).length}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center">
            <Gift className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">{formatNumber(challenges.reduce((acc, c) => c.completed ? acc + c.reward : acc, 0))}</div>
            <div className="text-sm text-gray-600">Points Earned</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center">
            <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold">{challenges.filter(c => !c.completed).length}</div>
            <div className="text-sm text-gray-600">Active</div>
          </div>
        </div>

        {/* Challenges List */}
        <div className="space-y-4">
          {challenges.map((challenge) => {
            const isCompleted = challenge.progress >= challenge.total
            
            return (
              <div
                key={challenge.id}
                className={`bg-white rounded-lg p-6 shadow-md ${isCompleted ? 'border-2 border-green-500' : ''}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold">{challenge.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${difficultyColors[challenge.difficulty]}`}>
                        {challenge.difficulty.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{challenge.description}</p>
                    
                    {/* Progress Bar */}
                    <div className="mb-2">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-semibold">{challenge.progress}/{challenge.total}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all"
                          style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1 text-primary-600 font-semibold">
                        <Gift className="w-4 h-4" />
                        +{challenge.reward} points
                      </span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-4 h-4" />
                        Expires in {challenge.expiresIn}
                      </span>
                    </div>
                  </div>

                  <div className="ml-4">
                    {challenge.completed ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-6 h-6" />
                        <span className="font-semibold">Claimed</span>
                      </div>
                    ) : isCompleted ? (
                      <Button onClick={() => claimReward(challenge.id)} size="sm">
                        Claim Reward
                      </Button>
                    ) : (
                      <Lock className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
