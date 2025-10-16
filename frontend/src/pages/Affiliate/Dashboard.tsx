import { useState } from 'react'
import { DollarSign, TrendingUp, Users, Link2, Copy, ExternalLink, BarChart3 } from 'lucide-react'
import Button from '@/components/common/Button'
import { formatPrice } from '@/utils/helpers'
import toast from 'react-hot-toast'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export default function AffiliateDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | 'all'>('30d')
  
  const affiliateStats = {
    totalEarnings: 2847.50,
    pendingEarnings: 456.80,
    conversions: 89,
    conversionRate: 7.1
  }

  const earningsData = [
    { date: 'Jan 1', earnings: 120 },
    { date: 'Jan 5', earnings: 280 },
    { date: 'Jan 10', earnings: 180 },
    { date: 'Jan 15', earnings: 340 },
    { date: 'Jan 20', earnings: 420 },
    { date: 'Jan 25', earnings: 380 },
    { date: 'Jan 30', earnings: 520 }
  ]

  const trafficData = [
    { source: 'Instagram', clicks: 450 },
    { source: 'YouTube', clicks: 380 },
    { source: 'Twitter', clicks: 250 },
    { source: 'TikTok', clicks: 167 }
  ]

  const productPerformance = [
    { name: 'Wireless Headphones', sales: 45, earnings: 675 },
    { name: 'Smart Watch', sales: 32, earnings: 960 },
    { name: 'Phone Case', sales: 28, earnings: 168 },
    { name: 'Bluetooth Speaker', sales: 21, earnings: 315 }
  ]

  const affiliateLinks = [
    { id: '1', name: 'Summer Collection', url: 'shoptok.com/aff/summer2024', clicks: 345, conversions: 23, earnings: 345.50, created: '2024-01-01' },
    { id: '2', name: 'Tech Deals', url: 'shoptok.com/aff/tech-deals', clicks: 289, conversions: 19, earnings: 456.80, created: '2024-01-10' },
    { id: '3', name: 'Fashion Week', url: 'shoptok.com/aff/fashion-week', clicks: 234, conversions: 15, earnings: 225.90, created: '2024-01-15' },
    { id: '4', name: 'Electronics Sale', url: 'shoptok.com/aff/electronics', clicks: 189, conversions: 12, earnings: 289.60, created: '2024-01-20' }
  ]

  const COLORS = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B']

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(`https://${text}`)
    toast.success('Link copied to clipboard!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Affiliate Dashboard</h1>
              <p className="text-gray-600">Track your earnings and manage affiliate links</p>
            </div>
            <Button className="flex items-center gap-2">
              <Link2 className="w-5 h-5" />
              Create New Link
            </Button>
          </div>
          
          <div className="flex gap-2">
            {(['7d', '30d', '90d', 'all'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedPeriod === period
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {period === 'all' ? 'All Time' : `Last ${period}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold mb-1">{formatPrice(affiliateStats.totalEarnings)}</div>
            <div className="text-gray-600 text-sm">Total Earnings</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{formatPrice(affiliateStats.pendingEarnings)}</div>
            <div className="text-gray-600 text-sm">Pending Earnings</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{affiliateStats.conversions}</div>
            <div className="text-gray-600 text-sm">Total Conversions</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{affiliateStats.conversionRate}%</div>
            <div className="text-gray-600 text-sm">Conversion Rate</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-6">Earnings Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={earningsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="earnings" stroke="#EF4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold mb-6">Traffic Sources</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trafficData}
                  dataKey="clicks"
                  nameKey="source"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold mb-6">Top Performing Products</h3>
          <div className="space-y-4">
            {productPerformance.map((product, index) => (
              <div key={product.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold">{product.name}</h4>
                    <p className="text-sm text-gray-600">{product.sales} sales</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-green-600">{formatPrice(product.earnings)}</p>
                  <p className="text-xs text-gray-600">Earnings</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Your Affiliate Links</h3>
            <Button size="sm">
              <Link2 className="w-4 h-4 mr-2" />
              Create New
            </Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">URL</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Clicks</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Conversions</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Earnings</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {affiliateLinks.map((link) => (
                  <tr key={link.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-semibold">{link.name}</p>
                      <p className="text-xs text-gray-500">Created {new Date(link.created).toLocaleDateString()}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <code className="text-sm bg-gray-100 px-2 py-1 rounded">{link.url}</code>
                        <button onClick={() => copyToClipboard(link.url)} className="p-1 hover:bg-gray-200 rounded">
                          <Copy className="w-4 h-4" />
                        </button>
                        <a href={`https://${link.url}`} target="_blank" rel="noopener noreferrer" className="p-1 hover:bg-gray-200 rounded">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold">{link.clicks}</td>
                    <td className="px-6 py-4">
                      <span className="font-semibold">{link.conversions}</span>
                      <span className="text-xs text-gray-500 ml-1">
                        ({((link.conversions / link.clicks) * 100).toFixed(1)}%)
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-green-600">{formatPrice(link.earnings)}</td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="outline">View Stats</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-primary-50 to-pink-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">How Affiliate Program Works</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Link2 className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold mb-2">1. Create Links</h4>
              <p className="text-gray-600 text-sm">Generate unique affiliate links for any product on ShopTok</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold mb-2">2. Share & Promote</h4>
              <p className="text-gray-600 text-sm">Share your links on social media, blogs, or with friends</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold mb-2">3. Earn Commission</h4>
              <p className="text-gray-600 text-sm">Get 15% commission on every sale from your links</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
