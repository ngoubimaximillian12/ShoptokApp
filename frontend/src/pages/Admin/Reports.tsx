import { useState } from 'react'
import { Flag, Eye, Check, X, MoreVertical, Search } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

interface Report {
  id: string
  type: 'video' | 'user' | 'product' | 'comment'
  targetId: string
  targetName: string
  reporter: string
  reason: string
  description: string
  status: 'pending' | 'reviewing' | 'resolved' | 'dismissed'
  createdAt: string
  priority: 'low' | 'medium' | 'high'
}

export default function AdminReports() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'reviewing' | 'resolved'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)

  const reports: Report[] = [
    {
      id: '1',
      type: 'video',
      targetId: 'vid123',
      targetName: 'Product Review Video',
      reporter: 'user_sarah',
      reason: 'Inappropriate content',
      description: 'This video contains misleading information about the product',
      status: 'pending',
      createdAt: '2024-01-15T10:30:00',
      priority: 'high'
    },
    {
      id: '2',
      type: 'user',
      targetId: 'user456',
      targetName: '@spammer123',
      reporter: 'user_mike',
      reason: 'Spam or scam',
      description: 'This user is sending spam messages to multiple users',
      status: 'reviewing',
      createdAt: '2024-01-15T09:15:00',
      priority: 'high'
    },
    {
      id: '3',
      type: 'product',
      targetId: 'prod789',
      targetName: 'Designer Watch',
      reporter: 'user_emma',
      reason: 'Counterfeit product',
      description: 'This product appears to be a fake designer item',
      status: 'pending',
      createdAt: '2024-01-14T15:20:00',
      priority: 'medium'
    },
    {
      id: '4',
      type: 'comment',
      targetId: 'comment321',
      targetName: 'Comment on video',
      reporter: 'user_alex',
      reason: 'Harassment or bullying',
      description: 'Offensive language directed at another user',
      status: 'resolved',
      createdAt: '2024-01-14T12:00:00',
      priority: 'low'
    }
  ]

  const filteredReports = reports.filter(report => {
    const matchesFilter = filter === 'all' || report.status === filter
    const matchesSearch = 
      report.targetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.reporter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.reason.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleAction = (reportId: string, action: 'approve' | 'dismiss') => {
    if (action === 'approve') {
      toast.success('Content removed and user notified')
    } else {
      toast.success('Report dismissed')
    }
    setSelectedReport(null)
  }

  const priorityColors = {
    low: 'bg-gray-100 text-gray-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700'
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    reviewing: 'bg-blue-100 text-blue-700',
    resolved: 'bg-green-100 text-green-700',
    dismissed: 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Content Reports</h1>
        <p className="text-gray-600">Review and moderate reported content</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reports..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'pending', 'reviewing', 'resolved'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  filter === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                {status === 'pending' && (
                  <span className="ml-2 px-2 py-0.5 bg-red-500 text-white rounded-full text-xs">
                    {reports.filter(r => r.status === 'pending').length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Flag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No reports found</h3>
            <p className="text-gray-600">All caught up! No reports match your filters.</p>
          </div>
        ) : (
          filteredReports.map((report) => (
            <div key={report.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${priorityColors[report.priority]}`}>
                      {report.priority.toUpperCase()}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${statusColors[report.status]}`}>
                      {report.status}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(report.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">
                    {report.type.charAt(0).toUpperCase() + report.type.slice(1)}: {report.targetName}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    <span className="font-semibold">Reason:</span> {report.reason}
                  </p>
                  <p className="text-gray-700 mb-3">{report.description}</p>
                  <p className="text-sm text-gray-500">
                    Reported by: <span className="font-semibold">@{report.reporter}</span>
                  </p>
                </div>
              </div>

              {report.status === 'pending' && (
                <div className="flex gap-3 pt-4 border-t">
                  <Button
                    onClick={() => setSelectedReport(report)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Review
                  </Button>
                  <Button
                    onClick={() => handleAction(report.id, 'approve')}
                    size="sm"
                    className="flex-1 bg-red-600 hover:bg-red-700"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Remove Content
                  </Button>
                  <Button
                    onClick={() => handleAction(report.id, 'dismiss')}
                    variant="outline"
                    size="sm"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Dismiss
                  </Button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Review Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold">Review Report</h2>
              <button
                onClick={() => setSelectedReport(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Report Details */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Report Details</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-600">Type</label>
                      <p className="font-semibold capitalize">{selectedReport.type}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Target</label>
                      <p className="font-semibold">{selectedReport.targetName}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Reporter</label>
                      <p className="font-semibold">@{selectedReport.reporter}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Reason</label>
                      <p className="font-semibold">{selectedReport.reason}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Description</label>
                      <p>{selectedReport.description}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Date Reported</label>
                      <p>{new Date(selectedReport.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Content Preview */}
                <div>
                  <h3 className="font-bold text-lg mb-4">Content Preview</h3>
                  <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                    <p className="text-gray-500">Content preview would appear here</p>
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full">
                      View Full Content
                    </Button>
                    <Button variant="outline" className="w-full">
                      View Reporter Profile
                    </Button>
                    <Button variant="outline" className="w-full">
                      View Content Owner Profile
                    </Button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 pt-6 border-t flex gap-3">
                <Button
                  onClick={() => handleAction(selectedReport.id, 'dismiss')}
                  variant="outline"
                  className="flex-1"
                >
                  <X className="w-4 h-4 mr-2" />
                  Dismiss Report
                </Button>
                <Button
                  onClick={() => handleAction(selectedReport.id, 'approve')}
                  className="flex-1 bg-red-600 hover:bg-red-700"
                >
                  <Flag className="w-4 h-4 mr-2" />
                  Remove Content & Ban User
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
