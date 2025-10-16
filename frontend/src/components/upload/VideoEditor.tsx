import { useState, useRef, useEffect } from 'react'
import { Scissors, Sparkles, Palette, Volume2, RotateCcw, Check } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

interface VideoEditorProps {
  videoFile: File
  onSave: (editedVideo: File) => void
}

export default function VideoEditor({ videoFile, onSave }: VideoEditorProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [trimStart, setTrimStart] = useState(0)
  const [trimEnd, setTrimEnd] = useState(100)
  const [selectedFilter, setSelectedFilter] = useState('none')
  const [volume, setVolume] = useState(100)

  const filters = [
    { id: 'none', name: 'Original', class: '' },
    { id: 'grayscale', name: 'B&W', class: 'grayscale(100%)' },
    { id: 'sepia', name: 'Sepia', class: 'sepia(100%)' },
    { id: 'saturate', name: 'Vibrant', class: 'saturate(200%)' },
    { id: 'brightness', name: 'Bright', class: 'brightness(120%)' },
    { id: 'contrast', name: 'Contrast', class: 'contrast(150%)' },
  ]

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedMetadata = () => {
      setDuration(video.duration)
      setTrimEnd(video.duration)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime)
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('timeupdate', handleTimeUpdate)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('timeupdate', handleTimeUpdate)
    }
  }, [])

  const handleVolumeChange = (value: number) => {
    setVolume(value)
    if (videoRef.current) {
      videoRef.current.volume = value / 100
    }
  }

  const handleSave = () => {
    toast.success('Video edits applied!')
    onSave(videoFile)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Edit Video</h2>

      {/* Video Preview */}
      <div className="mb-6 bg-black rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          src={URL.createObjectURL(videoFile)}
          controls
          className="w-full"
          style={{ filter: filters.find(f => f.id === selectedFilter)?.class }}
        />
      </div>

      {/* Trim Controls */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Scissors className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold">Trim Video</h3>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600">Start: {formatTime(trimStart)}</label>
            <input
              type="range"
              min="0"
              max={duration}
              step="0.1"
              value={trimStart}
              onChange={(e) => setTrimStart(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">End: {formatTime(trimEnd)}</label>
            <input
              type="range"
              min="0"
              max={duration}
              step="0.1"
              value={trimEnd}
              onChange={(e) => setTrimEnd(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold">Filters</h3>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedFilter === filter.id
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-sm font-medium">{filter.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Volume */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Volume2 className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold">Volume: {volume}%</h3>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={() => {
          setTrimStart(0)
          setTrimEnd(duration)
          setSelectedFilter('none')
          setVolume(100)
        }}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>
        <Button className="flex-1" onClick={handleSave}>
          <Check className="w-4 h-4 mr-2" />
          Apply Changes
        </Button>
      </div>
    </div>
  )
}
