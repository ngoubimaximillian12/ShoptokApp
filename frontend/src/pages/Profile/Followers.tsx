import { useState } from 'react'
import Avatar from '@/components/common/Avatar'
import Button from '@/components/common/Button'

const Followers = () => {
  const [followStates, setFollowStates] = useState<Record<string, boolean>>({})
  const followers: any[] = []

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Followers</h1>
      <div className="space-y-4">
        {followers.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No followers yet</p>
          </div>
        ) : (
          followers.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg">
              <div className="flex items-center gap-4">
                <Avatar src={user.avatar} size="md" />
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-500">@{user.username}</p>
                </div>
              </div>
              <Button
                variant={followStates[user.id] ? 'outline' : 'primary'}
                onClick={() => setFollowStates(prev => ({ ...prev, [user.id]: !prev[user.id] }))}
              >
                {followStates[user.id] ? 'Following' : 'Follow'}
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Followers
