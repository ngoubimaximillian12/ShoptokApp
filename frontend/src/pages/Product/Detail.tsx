import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, ShoppingCart, Star, Truck, Shield, RotateCcw, Share2, ChevronLeft, ChevronRight, Bell } from 'lucide-react'
import Button from '@/components/common/Button'
import ShareButton from '@/components/common/ShareButton'
import ReportModal from '@/components/common/ReportModal'
import PriceAlertModal from '@/pages/Product/PriceAlert'
import QASection from '@/components/product/QASection'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { id } = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'qa'>('description')
  const [showReportModal, setShowReportModal] = useState(false)
  const [showPriceAlert, setShowPriceAlert] = useState(false)

  const product = {
    id: id || '1',
    name: 'Wireless Noise-Canceling Headphones',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 1234,
    inStock: true,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800'
    ],
    description: `Experience premium sound quality with our advanced wireless noise-canceling headphones. 
    
Features:
- Active Noise Cancellation (ANC)
- 30-hour battery life
- Premium comfort padding
- Bluetooth 5.0 connectivity
- Fast charging (10 min = 5 hours)
- Multi-device pairing
- Premium carrying case included

Perfect for travel, work, or relaxation. Industry-leading noise cancellation blocks out distractions so you can focus on what matters most.`,
    seller: {
      name: 'TechGear Official',
      verified: true,
      rating: 4.9,
      sales: 50000
    },
    shipping: {
      free: true,
      estimatedDays: '3-5'
    }
  }

  const handleAddToCart = () => {
    toast.success('Added to cart!')
  }

  const handleBuyNow = () => {
    toast.success('Proceeding to checkout...')
  }

  const reviews = [
    {
      id: '1',
      user: 'Sarah Johnson',
      avatar: 'https://i.pravatar.cc/150?img=5',
      rating: 5,
      date: '2 weeks ago',
      verified: true,
      comment: 'Absolutely amazing! Best headphones I\'ve ever owned. The noise cancellation is incredible.',
      helpful: 234
    },
    {
      id: '2',
      user: 'Mike Chen',
      avatar: 'https://i.pravatar.cc/150?img=7',
      rating: 4,
      date: '1 month ago',
      verified: true,
      comment: 'Great sound quality and comfortable for long sessions. Battery life is as advertised.',
      helpful: 189
    },
    {
      id: '3',
      user: 'Emma Wilson',
      avatar: 'https://i.pravatar.cc/150?img=9',
      rating: 5,
      date: '2 months ago',
      verified: true,
      comment: 'Perfect for my daily commute. Worth every penny!',
      helpful: 156
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary-600">Products</Link>
          <span>/</span>
          <span className="text-gray-900">Electronics</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-4 relative">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
              <button
                onClick={() => setSelectedImage((selectedImage - 1 + product.images.length) % product.images.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setSelectedImage((selectedImage + 1) % product.images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-primary-600' : 'border-transparent'
                  }`}
                >
                  <img src={image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-white rounded-xl shadow-md p-8">
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{product.rating}</span>
                </div>
                <span className="text-gray-600">({product.reviews} reviews)</span>
                <span className="text-green-600 font-semibold">{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl font-bold text-primary-600">${product.price}</span>
                  <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                    Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </div>
                <button
                  onClick={() => setShowPriceAlert(true)}
                  className="text-sm text-primary-600 hover:underline flex items-center gap-1"
                >
                  <Bell className="w-4 h-4" />
                  Set price alert
                </button>
              </div>

              {/* Seller Info */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{product.seller.name}</span>
                    {product.seller.verified && (
                      <span className="text-primary-600">✓</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    {product.seller.rating} ★ | {product.seller.sales.toLocaleString()} sales
                  </div>
                </div>
                <Button size="sm" variant="outline">Visit Store</Button>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Quantity</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border rounded-lg hover:bg-gray-100"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 h-10 text-center border rounded-lg"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border rounded-lg hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-6">
                <Button onClick={handleAddToCart} variant="outline" className="flex-1">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button onClick={handleBuyNow} className="flex-1">
                  Buy Now
                </Button>
                <button className="p-3 border rounded-lg hover:bg-gray-100">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              {/* Share & Report */}
              <div className="flex gap-3 mb-6">
                <ShareButton
                  url={`/products/${product.id}`}
                  title={product.name}
                  description={`Check out ${product.name} for $${product.price}`}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowReportModal(true)}
                  className="flex-1"
                >
                  Report Product
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="text-center">
                  <Truck className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <p className="text-xs font-semibold">Free Shipping</p>
                  <p className="text-xs text-gray-600">{product.shipping.estimatedDays} days</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <p className="text-xs font-semibold">Secure Payment</p>
                  <p className="text-xs text-gray-600">100% protected</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 mx-auto mb-2 text-primary-600" />
                  <p className="text-xs font-semibold">Easy Returns</p>
                  <p className="text-xs text-gray-600">30-day policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-xl shadow-md">
          {/* Tab Headers */}
          <div className="border-b flex">
            <button
              onClick={() => setActiveTab('description')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'description'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'reviews'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Reviews ({product.reviews})
            </button>
            <button
              onClick={() => setActiveTab('qa')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'qa'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Questions & Answers
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="whitespace-pre-line text-gray-700">{product.description}</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b pb-6 last:border-b-0">
                    <div className="flex items-start gap-4">
                      <img
                        src={review.avatar}
                        alt={review.user}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold">{review.user}</span>
                          {review.verified && (
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">{review.date}</span>
                        </div>
                        <p className="text-gray-700 mb-3">{review.comment}</p>
                        <button className="text-sm text-gray-600 hover:text-gray-900">
                          Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'qa' && (
              <QASection productId={product.id} />
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showReportModal && (
        <ReportModal
          type="product"
          targetId={product.id}
          targetName={product.name}
          onClose={() => setShowReportModal(false)}
        />
      )}

      {showPriceAlert && (
        <PriceAlertModal
          productId={product.id}
          productName={product.name}
          currentPrice={product.price}
          onClose={() => setShowPriceAlert(false)}
        />
      )}
    </div>
  )
}
