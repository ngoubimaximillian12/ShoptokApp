import { useState } from 'react'
import { Flag, Ban, AlertTriangle, X } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

interface ReportModalProps {
  type: 'user' | 'content' | 'product'
  targetId: string
  targetName: string
  onClose: () => void
}

export default function ReportModal({ type, targetId, targetName, onClose }: ReportModalProps) {
  const [action, setAction] = useState<'report' | 'block'>('report')
  const [reason, setReason] = useState('')
  const [details, setDetails] = useState('')

  const reportReasons = {
    user: [
      'Spam or scam',
      'Harassment or bullying',
      'Impersonation',
      'Inappropriate content',
      'Other'
    ],
    content: [
      'Spam',
      'Inappropriate content',
      'Misinformation',
      'Copyright violation',
      'Violence or dangerous content',
      'Other'
    ],
    product: [
      'Counterfeit product',
      'Misleading description',
      'Prohibited item',
      'Price manipulation',
      'Other'
    ]
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (action === 'block') {
      toast.success(`${type === 'user' ? 'User' : 'Content'} blocked successfully`)
    } else {
      toast.success('Report submitted. We\'ll review it shortly.')
    }
    
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-lg w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            {action === 'block' ? (
              <Ban className="w-6 h-6 text-red-600" />
            ) : (
              <Flag className="w-6 h-6 text-orange-600" />
            )}
            <h2 className="text-xl font-bold">
              {action === 'block' ? 'Block' : 'Report'} {type}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toggle */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setAction('report')}
            className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
              action === 'report'
                ? 'bg-orange-100 text-orange-700'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Flag className="w-4 h-4 inline mr-2" />
            Report
          </button>
          {type === 'user' && (
            <button
              onClick={() => setAction('block')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                action === 'block'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              <Ban className="w-4 h-4 inline mr-2" />
              Block
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Target Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              {action === 'block' ? 'Blocking' : 'Reporting'}: <span className="font-semibold">{targetName}</span>
            </p>
          </div>

          {/* Reason Selection */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {action === 'block' ? 'Block reason' : 'Report reason'} *
            </label>
            <select
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Select a reason</option>
              {reportReasons[type].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Additional Details */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Additional details (optional)
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={4}
              placeholder="Provide more information to help us understand the issue..."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Warning Messages */}
          {action === 'block' ? (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-800">
                <p className="font-semibold mb-1">You won't see content from this user</p>
                <p>They won't be able to message you or see your activity.</p>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
              <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p>Your report is anonymous. We'll review it and take appropriate action.</p>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!reason}
              className={`flex-1 ${action === 'block' ? 'bg-red-600 hover:bg-red-700' : ''}`}
            >
              {action === 'block' ? 'Block User' : 'Submit Report'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
