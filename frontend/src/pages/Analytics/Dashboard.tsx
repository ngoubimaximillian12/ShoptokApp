import { useState } from 'react'
import { TrendingUp, DollarSign, Users, ShoppingBag, Eye, Heart, Share2, MessageCircle } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('7d')

  const stats = [
    { label: 'Total Revenue', value: '$12,426', change: '+12.5%', icon: DollarSign, color: 'text-green-600' },
    { label: 'Total Orders', value: '342', change: '+8.2%', icon: ShoppingBag, color: 'text-blue-600' },
    { label: 'Total Users', value: '2,847', change: '+15.3%', icon: Users, color: 'text-purple-600' },
    { label: 'Video Views', value: '45.2K', change: '+23.1%', icon: Eye, color: 'text-pink-600' },
  ]

  const revenueData = [
    { name: 'Mon', revenue: 4000, orders: 24 },
    { name: 'Tue', revenue: 3000, orders: 18 },
    { name: 'Wed', revenue: 5000, orders: 32 },
    { name: 'Thu', revenue: 2780, orders: 20 },
    { name: 'Fri', revenue: 6890, orders: 45 },
    { name: 'Sat', revenue: 8390, orders: 52 },
    { name: 'Sun', revenue: 7490, orders: 48 },
  ]

  const categoryData = [
    { name: 'Electronics', value: 400, color: '#ef4444' },
    { name: 'Fashion', value: 300, color: '#3b82f6' },
    { name: 'Home & Garden', value: 200, color: '#10b981' },
    { name: 'Sports', value: 150, color: '#f59e0b' },
    { name: 'Beauty', value: 100, color: '#8b5cf6' },
  ]

  const engagementData = [
    { name: 'Mon', likes: 1200, shares: 450, comments: 320 },
    { name: 'Tue', likes: 1400, shares: 520, comments: 380 },
    { name: 'Wed', likes: 1800, shares: 680, comments: 450 },
    { name: 'Thu', likes: 1600, shares: 590, comments: 410 },
    { name: 'Fri', likes: 2100, shares: 780, comments: 520 },
    { name: 'Sat', likes: 2400, shares: 890, comments: 610 },
    { name: 'Sun', likes: 2200, shares: 820, comments: 580 },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Track your performance and growth</p>
          </div>
          
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-green-600 font-semibold text-sm">{stat.change}</span>
                </div>
                <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.label}</h3>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Revenue Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Sales by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold mb-4">Engagement Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="likes" fill="#ef4444" />
              <Bar dataKey="shares" fill="#3b82f6" />
              <Bar dataKey="comments" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
