import { useState } from 'react'
import { Gift, Star, Heart, Crown, Zap, Sparkles } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'

interface VirtualGift {
  id: string
  name: string
  emoji: string
  price: number
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
}

export default function GiftStore() {
  const [balance, setBalance] = useState(500)
  const [selectedGift, setSelectedGift] = useState<VirtualGift | null>(null)

  const gifts: VirtualGift[] = [
    { id: '1', name: 'Heart', emoji: '❤️', price: 10, rarity: 'common' },
    { id: '2', name: 'Rose', emoji: '🌹', price: 25, rarity: 'common' },
    { id: '3', name: 'Star', emoji: '⭐', price: 50, rarity: 'rare' },
    { id: '4', name: 'Fire', emoji: '🔥', price: 75, rarity: 'rare' },
    { id: '5', name: 'Diamond', emoji: '💎', price: 100, rarity: 'epic' },
    { id: '6', name: 'Trophy', emoji: '🏆', price: 150, rarity: 'epic' },
    { id: '7', name: 'Crown', emoji: '👑', price: 250, rarity: 'legendary' },
    { id: '8', name: 'Rocket', emoji: '🚀', price: 500, rarity: 'legendary' },
  ]

  const rarityColors = {
    common: 'border-gray-300 bg-gray-50',
    rare: 'border-blue-300 bg-blue-50',
    epic: 'border-purple-300 bg-purple-50',
    legendary: 'border-yellow-300 bg-yellow-50'
  }

  const rarityBadges = {
    common: 'bg-gray-200 text-gray-700',
    rare: 'bg-blue-200 text-blue-700',
    epic: 'bg-purple-200 text-purple-700',
    legendary: 'bg-yellow-200 text-yellow-700'
  }

  const handlePurchase = (gift: VirtualGift) => {
    if (balance >= gift.price) {
      setBalance(balance - gift.price)
      toast.success(`Purchased ${gift.name}!`)
    } else {
      toast.error('Insufficient balance')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gift className="w-10 h-10 text-primary-600" />
            <h1 className="text-4xl font-bold">Virtual Gifts Store</h1>
          </div>
          <p className="text-gray-600 mb-6">Send gifts to your favorite creators during live streams</p>
          
          {/* Balance */}
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <span className="font-bold text-xl">{balance} Coins</span>
            <Button size="sm" variant="outline" className="ml-2">
              Add Coins
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 justify-center mb-8">
          {['All', 'Common', 'Rare', 'Epic', 'Legendary'].map((filter) => (
            <button
              key={filter}
              className="px-4 py-2 rounded-lg font-semibold transition-colors hover:bg-white"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gifts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {gifts.map((gift) => (
            <div
              key={gift.id}
              className={`border-2 rounded-xl p-6 text-center transition-all hover:scale-105 cursor-pointer ${rarityColors[gift.rarity]}`}
              onClick={() => setSelectedGift(gift)}
            >
              <div className="text-6xl mb-3">{gift.emoji}</div>
              <h3 className="font-bold text-lg mb-2">{gift.name}</h3>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${rarityBadges[gift.rarity]}`}>
                {gift.rarity.toUpperCase()}
              </span>
              <div className="flex items-center justify-center gap-1 text-primary-600 font-bold mb-4">
                <Sparkles className="w-4 h-4" />
                <span>{gift.price} Coins</span>
              </div>
              <Button
                size="sm"
                className="w-full"
                disabled={balance < gift.price}
                onClick={(e) => {
                  e.stopPropagation()
                  handlePurchase(gift)
                }}
              >
                Send Gift
              </Button>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">How Virtual Gifts Work</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-bold mb-2">1. Purchase Gifts</h3>
              <p className="text-gray-600 text-sm">Buy virtual gifts using coins from the store</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="font-bold mb-2">2. Send to Creators</h3>
              <p className="text-gray-600 text-sm">Send gifts during live streams to show support</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="font-bold mb-2">3. Support & Earn</h3>
              <p className="text-gray-600 text-sm">Creators earn from gifts, you earn loyalty points</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
