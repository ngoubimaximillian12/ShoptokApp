import { useState, useEffect } from 'react'
import { VideoCardSkeleton } from '@/components/common/Skeleton'
import VideoCard from '@/components/video/VideoCard'

export default function VideoFeed() {
  const [loading, setLoading] = useState(true)

  const videos = [
    {
      id: '1',
      user: {
        name: 'techreview_sam',
        avatar: 'https://i.pravatar.cc/150?img=1',
        verified: true
      },
      caption: 'Unboxing the latest wireless headphones! 🎧 #tech #review',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      likes: 12500,
      comments: 234,
      shares: 89,
      product: {
        id: '1',
        name: 'Wireless Noise-Canceling Headphones',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'
      }
    },
    {
      id: '2',
      user: {
        name: 'fashion_emma',
        avatar: 'https://i.pravatar.cc/150?img=5',
        verified: true
      },
      caption: 'Summer outfit inspiration! ☀️👗 #fashion #ootd',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      likes: 8900,
      comments: 156,
      shares: 45,
      product: {
        id: '2',
        name: 'Designer Summer Dress',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=200'
      }
    },
    {
      id: '3',
      user: {
        name: 'gadget_mike',
        avatar: 'https://i.pravatar.cc/150?img=7',
        verified: false
      },
      caption: 'This smart watch changed my life! ⌚ #smartwatch #tech',
      video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      likes: 15600,
      comments: 289,
      shares: 112,
      product: {
        id: '3',
        name: 'Smart Watch Pro',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200'
      }
    }
  ]

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Video Feed</h1>

        <div className="space-y-8">
          {loading ? (
            // Show Skeletons while loading
            [...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-32 mb-2 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
                  </div>
                </div>
                <VideoCardSkeleton />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                </div>
              </div>
            ))
          ) : (
            // Show actual videos
            videos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
