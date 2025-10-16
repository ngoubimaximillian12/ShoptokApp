import { Flag, Users, Video, ShoppingBag, TrendingUp, AlertTriangle } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function AdminDashboard() {
  const stats = [
    { label: 'Pending Reports', value: '24', change: '+3', icon: Flag, color: 'text-red-600 bg-red-50' },
    { label: 'Active Users', value: '12.5K', change: '+125', icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Videos Today', value: '342', change: '+18', icon: Video, color: 'text-purple-600 bg-purple-50' },
    { label: 'Products Listed', value: '1,234', change: '+45', icon: ShoppingBag, color: 'text-green-600 bg-green-50' }
  ]

  const activityData = [
    { name: 'Mon', users: 4000, videos: 2400 },
    { name: 'Tue', users: 3000, videos: 1398 },
    { name: 'Wed', users: 2000, videos: 9800 },
    { name: 'Thu', users: 2780, videos: 3908 },
    { name: 'Fri', users: 1890, videos: 4800 },
    { name: 'Sat', users: 2390, videos: 3800 },
    { name: 'Sun', users: 3490, videos: 4300 }
  ]

  const recentReports = [
    { id: '1', type: 'Video', reporter: 'user123', reason: 'Inappropriate content', status: 'pending', time: '5 min ago' },
    { id: '2', type: 'User', reporter: 'user456', reason: 'Spam/Scam', status: 'pending', time: '12 min ago' },
    { id: '3', type: 'Product', reporter: 'user789', reason: 'Counterfeit', status: 'reviewing', time: '23 min ago' },
    { id: '4', type: 'Comment', reporter: 'user321', reason: 'Harassment', status: 'pending', time: '35 min ago' }
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Overview of platform activity and moderation</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Activity Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold mb-6">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="videos" stroke="#8B5CF6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold mb-6">Recent Reports</h3>
          <div className="space-y-4">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{report.type}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      report.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {report.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{report.reason}</p>
                  <p className="text-xs text-gray-500 mt-1">Reported by {report.reporter} • {report.time}</p>
                </div>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">
            <Flag className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="font-semibold">Review Reports</p>
            <p className="text-sm text-gray-600">24 pending</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">
            <Users className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="font-semibold">Manage Users</p>
            <p className="text-sm text-gray-600">Ban or verify</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors">
            <AlertTriangle className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <p className="font-semibold">Flagged Content</p>
            <p className="text-sm text-gray-600">12 items</p>
          </button>
        </div>
      </div>
    </div>
  )
}
