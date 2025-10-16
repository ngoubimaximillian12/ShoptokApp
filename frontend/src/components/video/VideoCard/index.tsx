import { useState } from 'react'
import { Heart, MessageCircle, Share2, ShoppingBag, MoreVertical, Bookmark, Users, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'
import Avatar from '@/components/common/Avatar'
import Button from '@/components/common/Button'
import ShareButton from '@/components/common/ShareButton'
import CommentSection from '@/components/video/CommentSection'
import DuetStitch from '@/components/video/DuetStitch'

interface VideoCardProps {
  id: string
  user: {
    name: string
    avatar: string
    verified?: boolean
  }
  caption: string
  video: string
  likes: number
  comments: number
  shares: number
  product?: {
    id: string
    name: string
    price: number
    image: string
  }
  allowDuet?: boolean
}

export default function VideoCard({ id, user, caption, video, likes, comments, shares, product, allowDuet = true }: VideoCardProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [showDuetStitch, setShowDuetStitch] = useState<'duet' | 'stitch' | null>(null)
  const [likesCount, setLikesCount] = useState(likes)

  const handleLike = () => {
    setLiked(!liked)
    setLikesCount(liked ? likesCount - 1 : likesCount + 1)
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* User Header */}
        <div className="p-4 flex items-center justify-between">
          <Link to={`/profile/${user.name}`} className="flex items-center gap-3">
            <Avatar src={user.avatar} verified={user.verified} size="md" />
            <div>
              <h3 className="font-semibold hover:underline">{user.name}</h3>
              <p className="text-sm text-gray-500">2 hours ago</p>
            </div>
          </Link>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
            {showMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-20">
                  {allowDuet && (
                    <>
                      <button
                        onClick={() => {
                          setShowDuetStitch('duet')
                          setShowMenu(false)
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-2"
                      >
                        <Users className="w-4 h-4" />
                        Duet
                      </button>
                      <button
                        onClick={() => {
                          setShowDuetStitch('stitch')
                          setShowMenu(false)
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-2"
                      >
                        <Scissors className="w-4 h-4" />
                        Stitch
                      </button>
                    </>
                  )}
                  <button className="w-full px-4 py-2 text-left hover:bg-gray-100">
                    Report
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Video */}
        <div className="relative bg-black aspect-[9/16] max-h-[600px]">
          <video
            src={video}
            className="w-full h-full object-contain"
            controls
            loop
          />
        </div>

        {/* Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 ${liked ? 'text-red-600' : 'text-gray-700'} hover:text-red-600 transition-colors`}
              >
                <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
                <span className="font-semibold">{likesCount}</span>
              </button>
              <button
                onClick={() => setShowComments(!showComments)}
                className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
              >
                <MessageCircle className="w-6 h-6" />
                <span className="font-semibold">{comments}</span>
              </button>
              <ShareButton
                url={`/feed?video=${id}`}
                title={caption}
                description={`Check out this video by ${user.name}`}
              />
            </div>
            <button
              onClick={() => setSaved(!saved)}
              className={`p-2 hover:bg-gray-100 rounded-full ${saved ? 'text-primary-600' : 'text-gray-700'}`}
            >
              <Bookmark className={`w-6 h-6 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Caption */}
          <p className="text-gray-800 mb-4">
            <span className="font-semibold">{user.name}</span> {caption}
          </p>

          {/* Product Card (if attached) */}
          {product && (
            <Link
              to={`/products/${product.id}`}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-sm mb-1">{product.name}</h4>
                <p className="text-primary-600 font-bold">${product.price}</p>
              </div>
              <Button size="sm">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Buy
              </Button>
            </Link>
          )}
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="border-t">
            <CommentSection videoId={id} />
          </div>
        )}
      </div>

      {/* Duet/Stitch Modal */}
      {showDuetStitch && (
        <DuetStitch
          originalVideo={{
            id,
            url: video,
            user: user.name,
            caption
          }}
          mode={showDuetStitch}
          onClose={() => setShowDuetStitch(null)}
        />
      )}
    </>
  )
}
