import { X, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockProducts } from '@/utils/mockData'
import { formatPrice } from '@/utils/helpers'
import Button from '@/components/common/Button'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/store/slices/cartSlice'
import toast from 'react-hot-toast'

export default function Wishlist() {
  const dispatch = useDispatch()
  const [items, setItems] = useState(mockProducts.slice(0, 6))

  const handleRemove = (id: string) => {
    setItems(items.filter(item => item.id !== id))
    toast.success('Removed from wishlist')
  }

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
    }))
    toast.success('Added to cart!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold mb-8">My Wishlist</h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden group relative">
                <button
                  onClick={() => handleRemove(product.id)}
                  className="absolute top-2 right-2 z-10 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-50 transition-colors"
                >
                  <X className="w-5 h-5 text-red-600" />
                </button>

                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </Link>

                <div className="p-4">
                  <Link to={`/products/${product.id}`}>
                    <h3 className="font-semibold mb-2 line-clamp-2 hover:text-primary-600">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-lg font-bold text-primary-600 mb-3">
                    {formatPrice(product.price)}
                  </p>
                  <Button
                    size="sm"
                    className="w-full flex items-center justify-center gap-2"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Your wishlist is empty</h3>
            <p className="text-gray-600 mb-6">Start adding products you love!</p>
            <Link to="/products">
              <Button>Browse Products</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
