import { useState } from 'react'
import { Send, Heart, MoreVertical, Flag } from 'lucide-react'
import Avatar from '@/components/common/Avatar'
import { formatDate } from '@/utils/helpers'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

interface Comment {
  id: string
  user: { name: string; avatar: string; verified?: boolean }
  text: string
  likes: number
  liked: boolean
  replies: Comment[]
  timestamp: string
}

interface CommentSectionProps {
  videoId: string
}

export default function CommentSection({ videoId }: CommentSectionProps) {
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      user: { name: 'sarah_j', avatar: 'https://i.pravatar.cc/150?img=5', verified: true },
      text: 'This is amazing! ��',
      likes: 234,
      liked: false,
      replies: [
        {
          id: '1-1',
          user: { name: 'mike_chen', avatar: 'https://i.pravatar.cc/150?img=7' },
          text: 'I agree! Just ordered it',
          likes: 12,
          liked: false,
          replies: [],
          timestamp: '2024-01-15T10:00:00'
        }
      ],
      timestamp: '2024-01-15T09:00:00'
    }
  ])
  const [replyingTo, setReplyingTo] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) return

    const newComment: Comment = {
      id: Date.now().toString(),
      user: { name: 'you', avatar: 'https://i.pravatar.cc/150?img=1' },
      text: comment,
      likes: 0,
      liked: false,
      replies: [],
      timestamp: new Date().toISOString()
    }

    setComments([newComment, ...comments])
    setComment('')
    toast.success('Comment posted!')
  }

  const handleLike = (commentId: string) => {
    setComments(comments.map(c => 
      c.id === commentId ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 } : c
    ))
  }

  return (
    <div className="bg-white rounded-lg p-6">
      <h3 className="text-xl font-bold mb-6">Comments ({comments.length})</h3>

      {/* Comment Input */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-3">
          <Avatar src="https://i.pravatar.cc/150?img=1" size="md" />
          <div className="flex-1">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 resize-none"
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-500">{comment.length}/500</span>
              <Button type="submit" size="sm" disabled={!comment.trim()}>
                <Send className="w-4 h-4 mr-2" />
                Post
              </Button>
            </div>
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((c) => (
          <div key={c.id}>
            <div className="flex gap-3">
              <Avatar src={c.user.avatar} size="md" verified={c.user.verified} />
              <div className="flex-1">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{c.user.name}</span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-gray-700">{c.text}</p>
                </div>
                
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <button
                    onClick={() => handleLike(c.id)}
                    className={`flex items-center gap-1 ${c.liked ? 'text-red-600' : 'text-gray-600'} hover:text-red-600`}
                  >
                    <Heart className={`w-4 h-4 ${c.liked ? 'fill-current' : ''}`} />
                    <span>{c.likes}</span>
                  </button>
                  <button
                    onClick={() => setReplyingTo(replyingTo === c.id ? null : c.id)}
                    className="text-gray-600 hover:text-primary-600"
                  >
                    Reply
                  </button>
                  <span className="text-gray-400">{formatDate(c.timestamp)}</span>
                  <button className="text-gray-400 hover:text-red-600">
                    <Flag className="w-4 h-4" />
                  </button>
                </div>

                {/* Reply Input */}
                {replyingTo === c.id && (
                  <div className="mt-3 ml-4 flex gap-2">
                    <input
                      type="text"
                      placeholder={`Reply to ${c.user.name}...`}
                      className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                    <Button size="sm">Reply</Button>
                  </div>
                )}

                {/* Replies */}
                {c.replies.length > 0 && (
                  <div className="mt-4 ml-8 space-y-4">
                    {c.replies.map((reply) => (
                      <div key={reply.id} className="flex gap-3">
                        <Avatar src={reply.user.avatar} size="sm" />
                        <div className="flex-1">
                          <div className="bg-gray-50 rounded-lg p-3">
                            <span className="font-semibold text-sm">{reply.user.name}</span>
                            <p className="text-gray-700 text-sm">{reply.text}</p>
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-xs">
                            <button className="flex items-center gap-1 text-gray-600 hover:text-red-600">
                              <Heart className="w-3 h-3" />
                              <span>{reply.likes}</span>
                            </button>
                            <span className="text-gray-400">{formatDate(reply.timestamp)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
