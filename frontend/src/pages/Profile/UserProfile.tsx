import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Camera, Edit, Settings, Share2 } from 'lucide-react'
import Avatar from '@/components/common/Avatar'
import Button from '@/components/common/Button'

const UserProfile = () => {
  const { username } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('videos')
  const [following, setFollowing] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setUser({
      id: '1',
      username: username || 'user',
      name: 'John Doe',
      avatar: '',
      bio: 'Content creator',
      verified: true,
      followers: 1000,
      following: 500,
      likes: 5000,
    })
    setLoading(false)
  }, [username])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">User not found</h1>
        <Button onClick={() => navigate('/')}>Go Home</Button>
      </div>
    )
  }

  const isOwnProfile = true

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="relative">
              <Avatar src={user.avatar} verified={user.verified} size="xl" />
              {isOwnProfile && (
                <button className="absolute bottom-0 right-0 p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold">{user.name}</h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">@{user.username}</p>

              <div className="flex gap-6 mb-4">
                <div>
                  <span className="font-bold text-lg">{user.followers}</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">Followers</span>
                </div>
                <div>
                  <span className="font-bold text-lg">{user.following}</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">Following</span>
                </div>
                <div>
                  <span className="font-bold text-lg">{user.likes}</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">Likes</span>
                </div>
              </div>

              {user.bio && (
                <p className="text-gray-700 dark:text-gray-300 mb-4">{user.bio}</p>
              )}

              <div className="flex gap-3">
                {isOwnProfile ? (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => navigate('/settings/profile')}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate('/settings')}
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant={following ? 'outline' : 'primary'}
                      onClick={() => setFollowing(!following)}
                    >
                      {following ? 'Following' : 'Follow'}
                    </Button>
                    <Button variant="outline">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-8">
            {['Videos', 'Products', 'Liked'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                  activeTab === tab.toLowerCase()
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-gray-500">No content yet</p>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
