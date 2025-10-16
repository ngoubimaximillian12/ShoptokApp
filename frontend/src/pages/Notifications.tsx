import { useState } from 'react'
import { Heart, MessageCircle, UserPlus, ShoppingBag, Radio, Gift } from 'lucide-react'
import Avatar from '@/components/common/Avatar'
import { formatDate } from '@/utils/helpers'
import { Link } from 'react-router-dom'

interface Notification {
  id: string
  type: 'like' | 'comment' | 'follow' | 'order' | 'live' | 'gift'
  user?: { name: string; avatar: string; verified?: boolean }
  message: string
  time: string
  read: boolean
  link?: string
}

export default function Notifications() {
  const [filter, setFilter] = useState('all')
  
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'like',
      user: { name: 'sarah_jones', avatar: 'https://i.pravatar.cc/150?img=5', verified: true },
      message: 'liked your video',
      time: '2024-01-15T10:00:00',
      read: false,
      link: '/feed',
    },
    {
      id: '2',
      type: 'follow',
      user: { name: 'mike_chen', avatar: 'https://i.pravatar.cc/150?img=7' },
      message: 'started following you',
      time: '2024-01-15T09:30:00',
      read: false,
      link: '/profile/mike_chen',
    },
    {
      id: '3',
      type: 'comment',
      user: { name: 'emma_wilson', avatar: 'https://i.pravatar.cc/150?img=9' },
      message: 'commented: "This is amazing! 🔥"',
      time: '2024-01-15T08:00:00',
      read: true,
      link: '/feed',
    },
    {
      id: '4',
      type: 'order',
      message: 'Your order #ORD-2024-001 has been delivered',
      time: '2024-01-14T16:00:00',
      read: true,
      link: '/orders',
    },
    {
      id: '5',
      type: 'live',
      user: { name: 'fashionista_sarah', avatar: 'https://i.pravatar.cc/150?img=10', verified: true },
      message: 'is live now! Join the stream',
      time: '2024-01-14T15:00:00',
      read: true,
      link: '/live/1',
    },
  ])

  const iconConfig = {
    like: { icon: Heart, color: 'text-red-500 bg-red-50' },
    comment: { icon: MessageCircle, color: 'text-blue-500 bg-blue-50' },
    follow: { icon: UserPlus, color: 'text-green-500 bg-green-50' },
    order: { icon: ShoppingBag, color: 'text-purple-500 bg-purple-50' },
    live: { icon: Radio, color: 'text-pink-500 bg-pink-50' },
    gift: { icon: Gift, color: 'text-yellow-500 bg-yellow-50' },
  }

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter)

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-gray-600 mt-1">{unreadCount} unread notifications</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
          {['all', 'like', 'comment', 'follow', 'order', 'live'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full whitespace-nowrap capitalize transition-all ${
                filter === f
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          {filteredNotifications.map((notification) => {
            const config = iconConfig[notification.type]
            const Icon = config.icon
            
            return (
              <Link
                key={notification.id}
                to={notification.link || '#'}
                onClick={() => markAsRead(notification.id)}
                className={`block p-4 rounded-lg transition-all hover:shadow-md ${
                  notification.read ? 'bg-white' : 'bg-blue-50 border-l-4 border-primary-600'
                }`}
              >
                <div className="flex gap-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${config.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        {notification.user && (
                          <div className="flex items-center gap-2 mb-1">
                            <img
                              src={notification.user.avatar}
                              alt={notification.user.name}
                              className="w-6 h-6 rounded-full"
                            />
                            <span className="font-semibold">{notification.user.name}</span>
                            {notification.user.verified && (
                              <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        )}
                        <p className="text-gray-700">{notification.message}</p>
                        <p className="text-sm text-gray-500 mt-1">{formatDate(notification.time)}</p>
                      </div>

                      {!notification.read && (
                        <div className="w-2 h-2 rounded-full bg-primary-600 flex-shrink-0 mt-2"></div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {filteredNotifications.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No notifications</h3>
            <p className="text-gray-600">
              {filter === 'all' ? 'You\'re all caught up!' : `No ${filter} notifications`}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
