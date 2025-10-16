import { useState, useRef, useEffect } from 'react'
import { Video, VideoOff, Mic, MicOff, Users, Heart, MessageCircle, DollarSign, Settings, X } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

export default function LiveBroadcast() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isLive, setIsLive] = useState(false)
  const [isCameraOn, setIsCameraOn] = useState(true)
  const [isMicOn, setIsMicOn] = useState(true)
  const [viewers, setViewers] = useState(0)
  const [likes, setLikes] = useState(0)
  const [earnings, setEarnings] = useState(0)
  const [comments, setComments] = useState<Array<{id: string, user: string, text: string}>>([])

  useEffect(() => {
    // Simulate viewer count
    if (isLive) {
      const interval = setInterval(() => {
        setViewers(prev => prev + Math.floor(Math.random() * 5))
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isLive])

  const startStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setIsLive(true)
      setViewers(1)
      toast.success('Stream started!')
    } catch (error) {
      toast.error('Failed to access camera/microphone')
    }
  }

  const stopStream = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
      videoRef.current.srcObject = null
    }
    setIsLive(false)
    toast.success('Stream ended!')
  }

  const toggleCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      const videoTrack = stream.getVideoTracks()[0]
      videoTrack.enabled = !videoTrack.enabled
      setIsCameraOn(videoTrack.enabled)
    }
  }

  const toggleMic = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      const audioTrack = stream.getAudioTracks()[0]
      audioTrack.enabled = !audioTrack.enabled
      setIsMicOn(audioTrack.enabled)
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-6 p-6">
          {/* Main Video Area */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-xl overflow-hidden relative aspect-video">
              <video
                ref={videoRef}
                autoPlay
                muted
                className="w-full h-full object-cover"
              />

              {/* Live Indicator */}
              {isLive && (
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 px-4 py-2 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-white font-bold">LIVE</span>
                </div>
              )}

              {/* Stats Overlay */}
              {isLive && (
                <div className="absolute top-4 right-4 space-y-2">
                  <div className="bg-black/70 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2">
                    <Users className="w-4 h-4 text-white" />
                    <span className="text-white font-bold">{viewers}</span>
                  </div>
                  <div className="bg-black/70 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-white font-bold">{likes}</span>
                  </div>
                  <div className="bg-black/70 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-500" />
                    <span className="text-white font-bold">${earnings}</span>
                  </div>
                </div>
              )}

              {/* Controls */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-3">
                {isLive ? (
                  <>
                    <button
                      onClick={toggleCamera}
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isCameraOn ? 'bg-gray-700' : 'bg-red-600'
                      }`}
                    >
                      {isCameraOn ? (
                        <Video className="w-6 h-6 text-white" />
                      ) : (
                        <VideoOff className="w-6 h-6 text-white" />
                      )}
                    </button>
                    <button
                      onClick={toggleMic}
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isMicOn ? 'bg-gray-700' : 'bg-red-600'
                      }`}
                    >
                      {isMicOn ? (
                        <Mic className="w-6 h-6 text-white" />
                      ) : (
                        <MicOff className="w-6 h-6 text-white" />
                      )}
                    </button>
                    <button
                      onClick={stopStream}
                      className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700"
                    >
                      <X className="w-6 h-6 text-white" />
                    </button>
                  </>
                ) : (
                  <Button onClick={startStream} size="lg" className="px-8">
                    Go Live
                  </Button>
                )}
              </div>
            </div>

            {/* Stream Settings */}
            {!isLive && (
              <div className="mt-6 bg-gray-900 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Stream Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Stream Title
                    </label>
                    <input
                      type="text"
                      placeholder="What are you streaming?"
                      className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Category
                    </label>
                    <select className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500">
                      <option>Fashion</option>
                      <option>Electronics</option>
                      <option>Beauty</option>
                      <option>Home & Garden</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell viewers about your stream..."
                      className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Chat & Info Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-xl p-6 h-[600px] flex flex-col">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Live Chat
              </h3>
              
              {/* Comments */}
              <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {isLive ? (
                  comments.length > 0 ? (
                    comments.map((comment) => (
                      <div key={comment.id} className="bg-gray-800 rounded-lg p-3">
                        <span className="font-semibold text-primary-400">{comment.user}</span>
                        <p className="text-white text-sm">{comment.text}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-gray-500 mt-8">
                      <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>No messages yet</p>
                    </div>
                  )
                ) : (
                  <div className="text-center text-gray-500 mt-8">
                    <p>Start your stream to see live chat</p>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              {isLive && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Send a message..."
                    className="flex-1 px-4 py-2 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                  <Button size="sm">Send</Button>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            {isLive && (
              <div className="mt-4 bg-gray-900 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Stream Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration</span>
                    <span className="text-white font-semibold">12:34</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Peak Viewers</span>
                    <span className="text-white font-semibold">{viewers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Gifts</span>
                    <span className="text-white font-semibold">24</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
