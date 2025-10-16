import { useState } from 'react'
import { Bell, TrendingDown, DollarSign, X } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

interface PriceAlertModalProps {
  productId: string
  productName: string
  currentPrice: number
  onClose: () => void
}

export default function PriceAlertModal({ 
  productId, 
  productName, 
  currentPrice, 
  onClose 
}: PriceAlertModalProps) {
  const [alertType, setAlertType] = useState<'percentage' | 'price'>('percentage')
  const [percentageValue, setPercentageValue] = useState(10)
  const [priceValue, setPriceValue] = useState(currentPrice * 0.9)
  const [email, setEmail] = useState('')

  const handleSetAlert = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Price alert set! We\'ll notify you when the price drops.')
    onClose()
  }

  const targetPrice = alertType === 'percentage' 
    ? currentPrice * (1 - percentageValue / 100)
    : priceValue

  const savings = currentPrice - targetPrice

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Bell className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold">Set Price Alert</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 bg-gray-50 rounded-lg mb-6">
          <p className="font-semibold mb-1">{productName}</p>
          <p className="text-2xl font-bold text-primary-600">
            ${currentPrice.toFixed(2)}
          </p>
          <p className="text-sm text-gray-600">Current price</p>
        </div>

        <form onSubmit={handleSetAlert} className="space-y-4">
          {/* Alert Type Toggle */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAlertType('percentage')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                alertType === 'percentage'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              By Percentage
            </button>
            <button
              type="button"
              onClick={() => setAlertType('price')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-colors ${
                alertType === 'price'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              By Price
            </button>
          </div>

          {/* Input Based on Type */}
          {alertType === 'percentage' ? (
            <div>
              <label className="block text-sm font-medium mb-2">
                Notify me when price drops by:
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={percentageValue}
                  onChange={(e) => setPercentageValue(parseInt(e.target.value))}
                  className="flex-1"
                />
                <span className="text-2xl font-bold w-16 text-center">
                  {percentageValue}%
                </span>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium mb-2">
                Notify me when price drops to:
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max={currentPrice}
                  value={priceValue}
                  onChange={(e) => setPriceValue(parseFloat(e.target.value))}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-lg font-semibold"
                />
              </div>
            </div>
          )}

          {/* Target Price Display */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-green-700">Target Price:</span>
              <span className="text-xl font-bold text-green-700">
                ${targetPrice.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <TrendingDown className="w-4 h-4" />
              <span>You'll save ${savings.toFixed(2)}</span>
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Email address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Info */}
          <p className="text-xs text-gray-600">
            We'll send you an email when the price drops to your target. You can unsubscribe anytime.
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              <Bell className="w-4 h-4 mr-2" />
              Set Alert
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
