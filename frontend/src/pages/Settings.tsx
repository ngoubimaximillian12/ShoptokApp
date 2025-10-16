import { useState } from 'react'
import { User, Bell, Lock, CreditCard, Globe, Moon, Sun, Trash2, Shield, Eye } from 'lucide-react'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import Avatar from '@/components/common/Avatar'
import { mockUser } from '@/utils/mockData'
import toast from 'react-hot-toast'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    orderUpdates: true,
    marketing: true,
    newFollowers: true,
    comments: true,
    likes: false,
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ]

  const handleSave = () => {
    toast.success('Settings saved successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold mb-8">Settings</h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
              {tabs.map(tab => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-md p-8">
              {/* Profile Settings */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
                  
                  <div className="flex items-center gap-6 mb-8">
                    <Avatar src={mockUser.avatar} size="xl" verified={mockUser.verified} />
                    <div>
                      <Button size="sm" className="mb-2">Change Avatar</Button>
                      <p className="text-sm text-gray-600">JPG, PNG or GIF. Max 5MB.</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <Input
                      label="Username"
                      defaultValue={mockUser.username}
                      placeholder="Your username"
                    />
                    <Input
                      label="Email"
                      type="email"
                      defaultValue={mockUser.email}
                      placeholder="your@email.com"
                    />
                    <div>
                      <label className="block text-sm font-medium mb-2">Bio</label>
                      <textarea
                        defaultValue={mockUser.bio}
                        rows={4}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                    <Input
                      label="Website"
                      placeholder="https://yourwebsite.com"
                    />
                    <Button onClick={handleSave}>Save Changes</Button>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-4">Notification Channels</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                          <div>
                            <p className="font-medium">Email Notifications</p>
                            <p className="text-sm text-gray-600">Receive updates via email</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={notifications.email}
                            onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                            className="w-5 h-5 text-primary-600 rounded"
                          />
                        </label>

                        <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                          <div>
                            <p className="font-medium">Push Notifications</p>
                            <p className="text-sm text-gray-600">Get notified on your device</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={notifications.push}
                            onChange={(e) => setNotifications({...notifications, push: e.target.checked})}
                            className="w-5 h-5 text-primary-600 rounded"
                          />
                        </label>

                        <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                          <div>
                            <p className="font-medium">SMS Notifications</p>
                            <p className="text-sm text-gray-600">Receive text messages</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={notifications.sms}
                            onChange={(e) => setNotifications({...notifications, sms: e.target.checked})}
                            className="w-5 h-5 text-primary-600 rounded"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-4">Activity Notifications</h3>
                      <div className="space-y-3">
                        {Object.entries({
                          orderUpdates: 'Order updates and shipping',
                          marketing: 'Marketing and promotions',
                          newFollowers: 'New followers',
                          comments: 'Comments on your posts',
                          likes: 'Likes on your posts',
                        }).map(([key, label]) => (
                          <label key={key} className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                            <p className="font-medium">{label}</p>
                            <input
                              type="checkbox"
                              checked={notifications[key as keyof typeof notifications]}
                              onChange={(e) => setNotifications({...notifications, [key]: e.target.checked})}
                              className="w-5 h-5 text-primary-600 rounded"
                            />
                          </label>
                        ))}
                      </div>
                    </div>

                    <Button onClick={handleSave}>Save Preferences</Button>
                  </div>
                </div>
              )}

              {/* Security */}
              {activeTab === 'security' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-4">Change Password</h3>
                      <div className="space-y-4">
                        <Input label="Current Password" type="password" />
                        <Input label="New Password" type="password" />
                        <Input label="Confirm New Password" type="password" />
                        <Button>Update Password</Button>
                      </div>
                    </div>

                    <div className="pt-6 border-t">
                      <h3 className="font-semibold mb-4">Two-Factor Authentication</h3>
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                        <p className="text-sm text-blue-900">
                          Add an extra layer of security to your account by enabling two-factor authentication.
                        </p>
                      </div>
                      <Button variant="outline">Enable 2FA</Button>
                    </div>

                    <div className="pt-6 border-t">
                      <h3 className="font-semibold mb-4">Active Sessions</h3>
                      <div className="space-y-3">
                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">MacBook Pro - Chrome</p>
                              <p className="text-sm text-gray-600">San Francisco, CA • Current session</p>
                            </div>
                            <span className="text-sm text-green-600 font-medium">Active</span>
                          </div>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">iPhone 14 - Safari</p>
                              <p className="text-sm text-gray-600">Los Angeles, CA • 2 days ago</p>
                            </div>
                            <Button size="sm" variant="outline">Revoke</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy */}
              {activeTab === 'privacy' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Privacy Settings</h2>
                  
                  <div className="space-y-6">
                    <div className="p-4 border rounded-lg">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <p className="font-medium">Private Account</p>
                          <p className="text-sm text-gray-600">Only approved followers can see your posts</p>
                        </div>
                        <input type="checkbox" className="w-5 h-5 text-primary-600 rounded" />
                      </label>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <p className="font-medium">Show Activity Status</p>
                          <p className="text-sm text-gray-600">Let others see when you're active</p>
                        </div>
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded" />
                      </label>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <p className="font-medium">Allow Tagging</p>
                          <p className="text-sm text-gray-600">Others can tag you in posts and comments</p>
                        </div>
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded" />
                      </label>
                    </div>

                    <div className="pt-6 border-t">
                      <h3 className="font-semibold mb-4">Blocked Accounts</h3>
                      <p className="text-sm text-gray-600 mb-4">Manage accounts you've blocked</p>
                      <Button variant="outline">Manage Blocked Accounts</Button>
                    </div>

                    <div className="pt-6 border-t">
                      <h3 className="font-semibold mb-4">Data & Privacy</h3>
                      <div className="space-y-3">
                        <Button variant="outline" className="w-full justify-start">
                          <Eye className="w-4 h-4 mr-2" />
                          Download Your Data
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Preferences */}
              {activeTab === 'preferences' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Preferences</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <div>
                          <p className="font-medium">Dark Mode</p>
                          <p className="text-sm text-gray-600">Use dark theme across the app</p>
                        </div>
                        <button
                          onClick={() => setIsDarkMode(!isDarkMode)}
                          className={`relative w-14 h-7 rounded-full transition-colors ${
                            isDarkMode ? 'bg-primary-600' : 'bg-gray-300'
                          }`}
                        >
                          <div className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${
                            isDarkMode ? 'transform translate-x-7' : ''
                          }`}>
                            {isDarkMode ? <Moon className="w-3 h-3 m-1" /> : <Sun className="w-3 h-3 m-1" />}
                          </div>
                        </button>
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Language</label>
                      <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500">
                        <option>English</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                        <option>Chinese</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Currency</label>
                      <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500">
                        <option>USD - US Dollar</option>
                        <option>EUR - Euro</option>
                        <option>GBP - British Pound</option>
                        <option>JPY - Japanese Yen</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Time Zone</label>
                      <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500">
                        <option>Pacific Time (PT)</option>
                        <option>Mountain Time (MT)</option>
                        <option>Central Time (CT)</option>
                        <option>Eastern Time (ET)</option>
                      </select>
                    </div>

                    <Button onClick={handleSave}>Save Preferences</Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
