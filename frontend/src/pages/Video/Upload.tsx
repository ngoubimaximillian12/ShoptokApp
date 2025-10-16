import { useState, useRef } from 'react'
import { Upload, X, Plus, Tag, DollarSign, Film } from 'lucide-react'
import Button from '@/components/common/Button'
import VideoEditor from '@/components/upload/VideoEditor'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

export default function VideoUpload() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [step, setStep] = useState<'upload' | 'edit' | 'details'>('upload')
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoPreview, setVideoPreview] = useState<string>('')
  const [formData, setFormData] = useState({
    caption: '',
    tags: [] as string[],
    tagInput: '',
    linkedProduct: '',
    allowComments: true,
    allowDuet: true,
    visibility: 'public' as 'public' | 'friends' | 'private'
  })

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.type.startsWith('video/')) {
        setVideoFile(file)
        setVideoPreview(URL.createObjectURL(file))
        setStep('edit')
      } else {
        toast.error('Please select a valid video file')
      }
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('video/')) {
      setVideoFile(file)
      setVideoPreview(URL.createObjectURL(file))
      setStep('edit')
    } else {
      toast.error('Please drop a valid video file')
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleVideoEdited = (editedVideo: File) => {
    setVideoFile(editedVideo)
    setStep('details')
  }

  const handleSkipEdit = () => {
    setStep('details')
  }

  const handleAddTag = () => {
    if (formData.tagInput.trim() && formData.tags.length < 10) {
      setFormData({
        ...formData,
        tags: [...formData.tags, formData.tagInput.trim()],
        tagInput: ''
      })
    }
  }

  const handleRemoveTag = (index: number) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // In a real app, upload to server here
    toast.success('Video uploaded successfully!')
    navigate('/feed')
  }

  const handleCancel = () => {
    if (videoFile) {
      URL.revokeObjectURL(videoPreview)
    }
    setVideoFile(null)
    setVideoPreview('')
    setStep('upload')
    setFormData({
      caption: '',
      tags: [],
      tagInput: '',
      linkedProduct: '',
      allowComments: true,
      allowDuet: true,
      visibility: 'public'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Upload Video</h1>
          <p className="text-gray-600">Share your content with the ShopTok community</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[
            { step: 'upload', label: 'Upload' },
            { step: 'edit', label: 'Edit' },
            { step: 'details', label: 'Details' }
          ].map((s, index) => (
            <div key={s.step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step === s.step 
                  ? 'bg-primary-600 text-white' 
                  : index < ['upload', 'edit', 'details'].indexOf(step)
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {index < ['upload', 'edit', 'details'].indexOf(step) ? '✓' : index + 1}
              </div>
              <span className={`ml-2 font-semibold ${
                step === s.step ? 'text-primary-600' : 'text-gray-600'
              }`}>
                {s.label}
              </span>
              {index < 2 && (
                <div className={`w-16 h-1 mx-4 ${
                  index < ['upload', 'edit', 'details'].indexOf(step) ? 'bg-green-600' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Upload */}
        {step === 'upload' && (
          <div className="bg-white rounded-xl shadow-lg p-12">
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Select video to upload</h3>
              <p className="text-gray-600 mb-4">Or drag and drop a file</p>
              <div className="text-sm text-gray-500 space-y-1">
                <p>MP4, MOV, or WebM</p>
                <p>Up to 1GB</p>
                <p>Resolution: 720p or higher recommended</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          </div>
        )}

        {/* Step 2: Edit Video */}
        {step === 'edit' && videoFile && (
          <div>
            <VideoEditor videoFile={videoFile} onSave={handleVideoEdited} />
            <div className="flex gap-4 mt-6">
              <Button variant="outline" onClick={handleCancel} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleSkipEdit} variant="outline" className="flex-1">
                Skip Editing
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Details */}
        {step === 'details' && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Video Preview */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Preview</h2>
                <div className="aspect-[9/16] bg-black rounded-lg overflow-hidden">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full h-full object-contain"
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep('edit')}
                  className="w-full mt-4"
                >
                  <Film className="w-4 h-4 mr-2" />
                  Edit Video Again
                </Button>
              </div>

              {/* Details Form */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold mb-4">Video Details</h2>

                  {/* Caption */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Caption</label>
                    <textarea
                      value={formData.caption}
                      onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                      rows={4}
                      maxLength={150}
                      placeholder="Write a catchy caption..."
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {formData.caption.length}/150 characters
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Tags</label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={formData.tagInput}
                        onChange={(e) => setFormData({ ...formData, tagInput: e.target.value })}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                        placeholder="Add tag..."
                        className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                      <Button type="button" onClick={handleAddTag} disabled={formData.tags.length >= 10}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                        >
                          <Tag className="w-3 h-3" />
                          {tag}
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(index)}
                            className="ml-1 hover:text-primary-900"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {formData.tags.length}/10 tags
                    </p>
                  </div>

                  {/* Linked Product */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Link Product (Optional)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.linkedProduct}
                        onChange={(e) => setFormData({ ...formData, linkedProduct: e.target.value })}
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Tag a product from your store
                    </p>
                  </div>

                  {/* Visibility */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Who can view this video?</label>
                    <select
                      value={formData.visibility}
                      onChange={(e) => setFormData({ ...formData, visibility: e.target.value as any })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="public">Public</option>
                      <option value="friends">Friends Only</option>
                      <option value="private">Private</option>
                    </select>
                  </div>

                  {/* Settings */}
                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={formData.allowComments}
                        onChange={(e) => setFormData({ ...formData, allowComments: e.target.checked })}
                        className="w-4 h-4 text-primary-600"
                      />
                      <span className="text-sm">Allow comments</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={formData.allowDuet}
                        onChange={(e) => setFormData({ ...formData, allowDuet: e.target.checked })}
                        className="w-4 h-4 text-primary-600"
                      />
                      <span className="text-sm">Allow Duet & Stitch</span>
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={handleCancel} className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1">
                    Post Video
                  </Button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
