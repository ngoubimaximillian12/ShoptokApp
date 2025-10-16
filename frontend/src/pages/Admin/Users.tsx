import { useState } from 'react'
import { Users, Search, Ban, CheckCircle, Shield, MoreVertical } from 'lucide-react'
import Button from '@/components/common/Button'
import Avatar from '@/components/common/Avatar'
import toast from 'react-hot-toast'

export default function AdminUsers() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'verified' | 'banned'>('all')

  const users = [
    { id: '1', username: 'sarah_j', name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?img=5', verified: true, banned: false, followers: 12500, videos: 89 },
    { id: '2', username: 'mike_chen', name: 'Mike Chen', avatar: 'https://i.pravatar.cc/150?img=7', verified: false, banned: false, followers: 8900, videos: 56 },
    { id: '3', username: 'spammer123', name: 'Spam Account', avatar: 'https://i.pravatar.cc/150?img=11', verified: false, banned: true, followers: 45, videos: 234 },
    { id: '4', username: 'emma_wilson', name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=9', verified: true, banned: false, followers: 15600, videos: 123 }
  ]

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = 
      filter === 'all' ||
      (filter === 'verified' && user.verified) ||
      (filter === 'banned' && user.banned)
    return matchesSearch && matchesFilter
  })

  const handleVerify = (userId: string) => {
    toast.success('User verified')
  }

  const handleBan = (userId: string) => {
    toast.success('User banned')
  }

  const handleUnban = (userId: string) => {
    toast.success('User unbanned')
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">User Management</h1>
        <p className="text-gray-600">Manage users, verify accounts, and handle bans</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'verified', 'banned'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  filter === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="space-y-4">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar src={user.avatar} verified={user.verified} size="lg" />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg">{user.name}</h3>
                    {user.banned && (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-semibold">
                        BANNED
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600">@{user.username}</p>
                  <div className="flex gap-4 text-sm text-gray-500 mt-1">
                    <span>{user.followers.toLocaleString()} followers</span>
                    <span>{user.videos} videos</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!user.verified && !user.banned && (
                  <Button size="sm" onClick={() => handleVerify(user.id)}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Verify
                  </Button>
                )}
                {user.banned ? (
                  <Button size="sm" variant="outline" onClick={() => handleUnban(user.id)}>
                    <Shield className="w-4 h-4 mr-2" />
                    Unban
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => handleBan(user.id)} className="text-red-600 border-red-600 hover:bg-red-50">
                    <Ban className="w-4 h-4 mr-2" />
                    Ban
                  </Button>
                )}
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
