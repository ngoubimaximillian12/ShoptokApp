import { useState } from 'react'
import { CreditCard, Plus, Trash2, Check } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

interface PaymentMethod {
  id: string
  type: 'visa' | 'mastercard' | 'amex'
  last4: string
  expiryMonth: number
  expiryYear: number
  isDefault: boolean
}

export default function PaymentMethods() {
  const [showAddCard, setShowAddCard] = useState(false)
  const [cards, setCards] = useState<PaymentMethod[]>([
    { id: '1', type: 'visa', last4: '4242', expiryMonth: 12, expiryYear: 2025, isDefault: true },
    { id: '2', type: 'mastercard', last4: '8888', expiryMonth: 6, expiryYear: 2026, isDefault: false }
  ])

  const [newCard, setNewCard] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  })

  const cardBrands = {
    visa: { name: 'Visa', color: 'bg-blue-600' },
    mastercard: { name: 'Mastercard', color: 'bg-red-600' },
    amex: { name: 'American Express', color: 'bg-green-600' }
  }

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault()
    const newCardData: PaymentMethod = {
      id: Date.now().toString(),
      type: 'visa',
      last4: newCard.number.slice(-4),
      expiryMonth: parseInt(newCard.expiry.split('/')[0]),
      expiryYear: 2000 + parseInt(newCard.expiry.split('/')[1]),
      isDefault: cards.length === 0
    }
    setCards([...cards, newCardData])
    setShowAddCard(false)
    setNewCard({ number: '', name: '', expiry: '', cvv: '' })
    toast.success('Card added successfully!')
  }

  const handleRemoveCard = (id: string) => {
    const card = cards.find(c => c.id === id)
    if (card?.isDefault && cards.length > 1) {
      toast.error('Please set another card as default first')
      return
    }
    setCards(cards.filter(c => c.id !== id))
    toast.success('Card removed')
  }

  const handleSetDefault = (id: string) => {
    setCards(cards.map(c => ({ ...c, isDefault: c.id === id })))
    toast.success('Default card updated')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Payment Methods</h1>
          <p className="text-gray-600">Manage your saved payment cards</p>
        </div>

        {/* Saved Cards */}
        <div className="space-y-4 mb-6">
          {cards.map((card) => (
            <div key={card.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-10 rounded flex items-center justify-center ${cardBrands[card.type].color}`}>
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">
                      {cardBrands[card.type].name} •••• {card.last4}
                    </div>
                    <div className="text-sm text-gray-600">
                      Expires {card.expiryMonth.toString().padStart(2, '0')}/{card.expiryYear}
                    </div>
                    {card.isDefault && (
                      <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded mt-1">
                        <Check className="w-3 h-3" />
                        Default
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!card.isDefault && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleSetDefault(card.id)}
                    >
                      Set as Default
                    </Button>
                  )}
                  <button
                    onClick={() => handleRemoveCard(card.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Card Button/Form */}
        {!showAddCard ? (
          <Button onClick={() => setShowAddCard(true)} className="w-full">
            <Plus className="w-5 h-5 mr-2" />
            Add New Card
          </Button>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-6">Add New Card</h2>
            <form onSubmit={handleAddCard} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Card Number</label>
                <input
                  type="text"
                  required
                  maxLength={19}
                  value={newCard.number}
                  onChange={(e) => setNewCard({...newCard, number: e.target.value.replace(/\D/g, '')})}
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                <input
                  type="text"
                  required
                  value={newCard.name}
                  onChange={(e) => setNewCard({...newCard, name: e.target.value})}
                  placeholder="John Doe"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Expiry Date</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    value={newCard.expiry}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '')
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4)
                      }
                      setNewCard({...newCard, expiry: value})
                    }}
                    placeholder="MM/YY"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">CVV</label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={newCard.cvv}
                    onChange={(e) => setNewCard({...newCard, cvv: e.target.value.replace(/\D/g, '')})}
                    placeholder="123"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddCard(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Add Card
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
