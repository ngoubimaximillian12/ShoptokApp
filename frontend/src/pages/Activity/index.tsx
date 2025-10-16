import { useState } from 'react'
import { Heart, MessageCircle, ShoppingBag, UserPlus, Award, Gift, Bell } from 'lucide-react'
import Avatar from '@/components/common/Avatar'
import { formatDate } from '@/utils/helpers'

interface Activity {
  id: string
  type: 'like' | 'comment' | 'purchase' | 'follow' | 'reward' | 'gift'
  user: { name: string; avatar: string; verified?: boolean }
  action: string
  target?: string
  timestamp: string
  read: boolean
}

export default function ActivityFeed() {
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: '1',
      type: 'like',
      user: { name: 'sarah_j', avatar: 'https://i.pravatar.cc/150?img=5', verified: true },
      action: 'liked your video',
      target: 'Wireless Headphones Review',
      timestamp: '2024-01-15T10:30:00',
      read: false
    },
    {
      id: '2',
      type: 'comment',
      user: { name: 'mike_chen', avatar: 'https://i.pravatar.cc/150?img=7' },
      action: 'commented on your video',
      target: 'This is amazing! 🔥',
      timestamp: '2024-01-15T09:15:00',
      read: false
    },
    {
      id: '3',
      type: 'purchase',
      user: { name: 'emma_wilson', avatar: 'https://i.pravatar.cc/150?img=9' },
      action: 'purchased from your recommendation',
      target: 'Smart Watch Pro',
      timestamp: '2024-01-14T15:20:00',
      read: true
    },
    {
      id: '4',
      type: 'follow',
      user: { name: 'alex_brown', avatar: 'https://i.pravatar.cc/150?img=11' },
      action: 'started following you',
      timestamp: '2024-01-14T12:00:00',
      read: true
    },
    {
      id: '5',
      type: 'reward',
      user: { name: 'System', avatar: '' },
      action: 'You earned a reward',
      target: '100 points for completing a challenge',
      timestamp: '2024-01-13T18:30:00',
      read: true
    },
    {
      id: '6',
      type: 'gift',
      user: { name: 'jessica_lee', avatar: 'https://i.pravatar.cc/150?img=13' },
      action: 'sent you a gift',
      target: '🎁 Diamond',
      timestamp: '2024-01-13T14:00:00',
      read: true
    }
  ])

  const getIcon = (type: Activity['type']) => {
    const icons = {
      like: <Heart className="w-5 h-5 text-red-500" />,
      comment: <MessageCircle className="w-5 h-5 text-blue-500" />,
      purchase: <ShoppingBag className="w-5 h-5 text-green-500" />,
      follow: <UserPlus className="w-5 h-5 text-purple-500" />,
      reward: <Award className="w-5 h-5 text-yellow-500" />,
      gift: <Gift className="w-5 h-5 text-pink-500" />
    }
    return icons[type]
  }

  const markAsRead = (id: string) => {
    setActivities(activities.map(a => a.id === id ? { ...a, read: true } : a))
  }

  const markAllAsRead = () => {
    setActivities(activities.map(a => ({ ...a, read: true })))
  }

  const filteredActivities = filter === 'unread' 
    ? activities.filter(a => !a.read)
    : activities

  const unreadCount = activities.filter(a => !a.read).length

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-3xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Bell className="w-8 h-8 text-primary-600" />
              <h1 className="text-3xl font-bold">Activity</h1>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-primary-600 hover:text-primary-700 font-semibold text-sm"
              >
                Mark all as read
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 bg-white rounded-lg p-1">
            <button
              onClick={() => setFilter('all')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                filter === 'all' 
                  ? 'bg-primary-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                filter === 'unread' 
                  ? 'bg-primary-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>
        </div>

        {/* Activity List */}
        <div className="space-y-2">
          {filteredActivities.length === 0 ? (
            <div className="bg-white rounded-lg p-12 text-center">
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No {filter === 'unread' ? 'unread' : ''} activities</p>
            </div>
          ) : (
            filteredActivities.map((activity) => (
              <div
                key={activity.id}
                onClick={() => !activity.read && markAsRead(activity.id)}
                className={`bg-white rounded-lg p-4 flex gap-4 items-start cursor-pointer transition-all hover:shadow-md ${
                  !activity.read ? 'border-l-4 border-primary-600' : ''
                }`}
              >
                <div className="flex-shrink-0">
                  {activity.user.avatar ? (
                    <Avatar 
                      src={activity.user.avatar} 
                      size="md" 
                      verified={activity.user.verified}
                    />
                  ) : (
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      {getIcon(activity.type)}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <span className="font-semibold">{activity.user.name}</span>
                      <span className="text-gray-600 ml-1">{activity.action}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!activity.read && (
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                      )}
                      {getIcon(activity.type)}
                    </div>
                  </div>
                  
                  {activity.target && (
                    <p className="text-gray-600 text-sm mb-2 truncate">{activity.target}</p>
                  )}
                  
                  <p className="text-xs text-gray-500">{formatDate(activity.timestamp)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
