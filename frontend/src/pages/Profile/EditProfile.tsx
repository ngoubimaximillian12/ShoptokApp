import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, X, Save } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

export default function EditProfile() {
  const navigate = useNavigate()
  const avatarInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    displayName: 'John Doe',
    username: 'johndoe',
    bio: 'Tech enthusiast | Product reviewer | Always hunting for the best deals 🛍️',
    location: 'San Francisco, CA',
    website: 'https://johndoe.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
    coverPhoto: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1500&h=400&fit=crop'
  })

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result as string })
        toast.success('Profile picture updated!')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, coverPhoto: reader.result as string })
        toast.success('Cover photo updated!')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Profile updated successfully!')
    navigate(`/profile/${formData.username}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Edit Profile</h1>
              <button
                onClick={() => navigate(`/profile/${formData.username}`)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Cover Photo */}
            <div className="relative h-48 bg-gradient-to-r from-primary-400 to-pink-400">
              <img
                src={formData.coverPhoto}
                alt="Cover"
                className="w-full h-full object-cover"
              />
              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg hover:bg-white transition-colors flex items-center gap-2"
              >
                <Camera className="w-4 h-4" />
                Change Cover
              </button>
              {formData.coverPhoto && (
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, coverPhoto: '' })}
                  className="absolute top-4 right-40 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Remove
                </button>
              )}
            </div>

            {/* Avatar */}
            <div className="px-6 -mt-16 mb-6">
              <div className="relative w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-white">
                <img
                  src={formData.avatar}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                >
                  <Camera className="w-8 h-8 text-white" />
                </button>
              </div>
            </div>

            {/* Form Fields */}
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Display Name</label>
                <input
                  type="text"
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Your display name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">@</span>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="username"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Your profile will be available at: shoptok.com/@{formData.username}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  maxLength={160}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Tell people about yourself..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.bio.length}/160 characters
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="City, Country"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Website</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="https://yourwebsite.com"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t bg-gray-50 flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(`/profile/${formData.username}`)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
