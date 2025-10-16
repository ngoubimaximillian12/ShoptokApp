import { useState, useRef, useEffect } from 'react'
import { X, Video, VideoOff, Mic, MicOff, Play, Square, RotateCcw, Check, AlertCircle } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

interface DuetStitchProps {
  originalVideo: {
    id: string
    url: string
    user: string
    caption: string
  }
  mode: 'duet' | 'stitch'
  onClose: () => void
}

export default function DuetStitch({ originalVideo, mode, onClose }: DuetStitchProps) {
  const navigate = useNavigate()
  const [step, setStep] = useState<'setup' | 'recording' | 'preview'>('setup')
  const [isRecording, setIsRecording] = useState(false)
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null)
  const [cameraOn, setCameraOn] = useState(false)
  const [micOn, setMicOn] = useState(true)
  const [countdown, setCountdown] = useState(0)
  const [recordingTime, setRecordingTime] = useState(0)
  const [stitchStartTime, setStitchStartTime] = useState(0)
  const [stitchEndTime, setStitchEndTime] = useState(5)
  
  const userVideoRef = useRef<HTMLVideoElement>(null)
  const originalVideoRef = useRef<HTMLVideoElement>(null)
  const previewVideoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const recordedChunksRef = useRef<Blob[]>([])
  const streamRef = useRef<MediaStream | null>(null)

  const maxRecordingTime = mode === 'duet' ? 60 : 30 // seconds

  useEffect(() => {
    return () => {
      // Cleanup
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  // Recording timer
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= maxRecordingTime) {
            stopRecording()
            return prev
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording, maxRecordingTime])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 720 },
          height: { ideal: 1280 },
          facingMode: 'user'
        },
        audio: micOn
      })
      
      streamRef.current = stream
      
      if (userVideoRef.current) {
        userVideoRef.current.srcObject = stream
      }
      
      setCameraOn(true)
      setStep('recording')
    } catch (error) {
      toast.error('Failed to access camera. Please check permissions.')
      console.error('Camera error:', error)
    }
  }

  const startCountdown = () => {
    setCountdown(3)
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          startRecording()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const startRecording = async () => {
    if (!streamRef.current) return

    try {
      recordedChunksRef.current = []
      
      const options = { mimeType: 'video/webm;codecs=vp9' }
      if (!MediaRecorder.isTypeSupported(options.mimeType)) {
        options.mimeType = 'video/webm'
      }
      
      const mediaRecorder = new MediaRecorder(streamRef.current, options)
      mediaRecorderRef.current = mediaRecorder

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' })
        setRecordedBlob(blob)
        
        if (previewVideoRef.current) {
          previewVideoRef.current.src = URL.createObjectURL(blob)
        }
        
        setStep('preview')
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      
      // Start original video playback for duet
      if (mode === 'duet' && originalVideoRef.current) {
        originalVideoRef.current.play()
      }
      
    } catch (error) {
      toast.error('Failed to start recording')
      console.error('Recording error:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      
      if (originalVideoRef.current) {
        originalVideoRef.current.pause()
      }
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }

  const resetRecording = () => {
    setRecordedBlob(null)
    setRecordingTime(0)
    setStep('setup')
    setCameraOn(false)
  }

  const handlePost = () => {
    if (!recordedBlob) return
    
    // In real app, upload the video here
    toast.success(`${mode === 'duet' ? 'Duet' : 'Stitch'} created successfully!`)
    navigate('/feed')
  }

  const toggleMic = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled
        setMicOn(audioTrack.enabled)
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between text-white">
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full">
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-bold">
            {mode === 'duet' ? 'Create Duet' : 'Create Stitch'}
          </h2>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Setup Step */}
      {step === 'setup' && (
        <div className="h-full flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full bg-gray-900 rounded-xl p-8 text-white">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-2">
                {mode === 'duet' ? 'Duet with @' + originalVideo.user : 'Stitch with @' + originalVideo.user}
              </h3>
              <p className="text-gray-400">
                {mode === 'duet' 
                  ? 'Record your video side-by-side with the original'
                  : 'Use up to 5 seconds from the original video and add your own'}
              </p>
            </div>

            {/* Stitch Time Selection */}
            {mode === 'stitch' && (
              <div className="mb-6 p-4 bg-gray-800 rounded-lg">
                <label className="block text-sm font-medium mb-3">Select Original Video Segment</label>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-400">Start Time (seconds)</label>
                    <input
                      type="number"
                      min="0"
                      max={stitchEndTime - 1}
                      value={stitchStartTime}
                      onChange={(e) => setStitchStartTime(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 bg-gray-700 rounded-lg text-white mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400">End Time (seconds, max 5s segment)</label>
                    <input
                      type="number"
                      min={stitchStartTime + 1}
                      max={Math.min(stitchStartTime + 5, 30)}
                      value={stitchEndTime}
                      onChange={(e) => setStitchEndTime(Math.min(stitchStartTime + 5, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 bg-gray-700 rounded-lg text-white mt-1"
                    />
                  </div>
                  <p className="text-xs text-gray-400">
                    Selected: {stitchEndTime - stitchStartTime} seconds
                  </p>
                </div>
              </div>
            )}

            {/* Settings */}
            <div className="space-y-3 mb-6">
              <label className="flex items-center justify-between">
                <span>Microphone</span>
                <button
                  onClick={() => setMicOn(!micOn)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    micOn ? 'bg-primary-600' : 'bg-gray-700'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    micOn ? 'translate-x-6' : 'translate-x-1'
                  }`}></div>
                </button>
              </label>
            </div>

            <Button onClick={startCamera} className="w-full">
              <Video className="w-5 h-5 mr-2" />
              Start Camera
            </Button>

            <div className="mt-6 p-4 bg-blue-900/50 border border-blue-500/50 rounded-lg">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">Tips:</p>
                  <ul className="text-gray-300 space-y-1 text-xs">
                    <li>• Make sure you're in a well-lit area</li>
                    <li>• {mode === 'duet' ? 'Both videos will play simultaneously' : 'Your video will play after the original clip'}</li>
                    <li>• Maximum {maxRecordingTime} seconds recording time</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recording Step */}
      {step === 'recording' && (
        <div className="h-full relative">
          {/* Video Grid */}
          <div className={`h-full ${mode === 'duet' ? 'grid grid-cols-2' : 'flex flex-col'}`}>
            {/* Original Video */}
            {mode === 'duet' && (
              <div className="relative bg-gray-900">
                <video
                  ref={originalVideoRef}
                  src={originalVideo.url}
                  className="w-full h-full object-cover"
                  muted
                  playsInline
                />
                <div className="absolute bottom-4 left-4 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
                  @{originalVideo.user}
                </div>
              </div>
            )}

            {/* User Video */}
            <div className="relative bg-black">
              <video
                ref={userVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover mirror"
              />
              <div className="absolute bottom-4 right-4 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
                You
              </div>
            </div>
          </div>

          {/* Countdown Overlay */}
          {countdown > 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="text-white text-9xl font-bold animate-pulse">
                {countdown}
              </div>
            </div>
          )}

          {/* Recording Indicator */}
          {isRecording && (
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-red-600 px-4 py-2 rounded-full text-white">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="font-bold">{formatTime(recordingTime)} / {formatTime(maxRecordingTime)}</span>
            </div>
          )}

          {/* Controls */}
          <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-6">
            <button
              onClick={toggleMic}
              className={`w-14 h-14 rounded-full flex items-center justify-center ${
                micOn ? 'bg-white/20' : 'bg-red-600'
              }`}
            >
              {micOn ? <Mic className="w-6 h-6 text-white" /> : <MicOff className="w-6 h-6 text-white" />}
            </button>

            {!isRecording && countdown === 0 ? (
              <button
                onClick={startCountdown}
                className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                <Play className="w-8 h-8 text-white ml-1" />
              </button>
            ) : isRecording ? (
              <button
                onClick={stopRecording}
                className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                <Square className="w-8 h-8 text-white" />
              </button>
            ) : null}

            <button
              onClick={resetRecording}
              className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <RotateCcw className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}

      {/* Preview Step */}
      {step === 'preview' && recordedBlob && (
        <div className="h-full flex flex-col">
          <div className="flex-1 bg-black flex items-center justify-center">
            <video
              ref={previewVideoRef}
              controls
              className="max-h-full max-w-full"
            />
          </div>

          <div className="p-6 bg-gray-900">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-white text-xl font-bold mb-4">Preview Your {mode === 'duet' ? 'Duet' : 'Stitch'}</h3>
              <div className="flex gap-3">
                <Button variant="outline" onClick={resetRecording} className="flex-1">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Re-record
                </Button>
                <Button onClick={handlePost} className="flex-1">
                  <Check className="w-4 h-4 mr-2" />
                  Post
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .mirror {
          transform: scaleX(-1);
        }
      `}</style>
    </div>
  )
}
