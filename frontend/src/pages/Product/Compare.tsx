import { useState } from 'react'
import { X, Plus, Check } from 'lucide-react'
import { mockProducts } from '@/utils/mockData'
import { formatPrice } from '@/utils/helpers'
import Button from '@/components/common/Button'
import { Link } from 'react-router-dom'

export default function ProductCompare() {
  const [selectedProducts, setSelectedProducts] = useState(mockProducts.slice(0, 3))

  const features = [
    'Price',
    'Rating',
    'In Stock',
    'Shipping',
    'Warranty',
    'Return Policy',
  ]

  const removeProduct = (id: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-display font-bold mb-8">Compare Products</h1>

        <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="p-6 text-left font-semibold">Features</th>
                {selectedProducts.map((product) => (
                  <th key={product.id} className="p-6 min-w-[250px]">
                    <div className="relative">
                      <button
                        onClick={() => removeProduct(product.id)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full aspect-square object-cover rounded-lg mb-4"
                      />
                      <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                      <Link to={`/products/${product.id}`}>
                        <Button size="sm" className="w-full">View Details</Button>
                      </Link>
                    </div>
                  </th>
                ))}
                {selectedProducts.length < 4 && (
                  <th className="p-6 min-w-[250px]">
                    <Link to="/products">
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 flex flex-col items-center justify-center hover:border-primary-500 transition-colors cursor-pointer">
                        <Plus className="w-12 h-12 text-gray-400 mb-2" />
                        <span className="text-gray-600">Add Product</span>
                      </div>
                    </Link>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-6 font-semibold">Price</td>
                {selectedProducts.map((product) => (
                  <td key={product.id} className="p-6 text-center">
                    <span className="text-2xl font-bold text-primary-600">
                      {formatPrice(product.price)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-6 font-semibold">Rating</td>
                {selectedProducts.map((product) => (
                  <td key={product.id} className="p-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-lg font-semibold">{product.rating}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="p-6 font-semibold">Availability</td>
                {selectedProducts.map((product) => (
                  <td key={product.id} className="p-6 text-center">
                    {product.inStock ? (
                      <span className="inline-flex items-center gap-1 text-green-600">
                        <Check className="w-5 h-5" />
                        In Stock
                      </span>
                    ) : (
                      <span className="text-red-600">Out of Stock</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="p-6 font-semibold">Shipping</td>
                {selectedProducts.map((product) => (
                  <td key={product.id} className="p-6 text-center">
                    <span className="text-green-600 font-medium">Free Shipping</span>
                  </td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="p-6 font-semibold">Warranty</td>
                {selectedProducts.map((product) => (
                  <td key={product.id} className="p-6 text-center">
                    1 Year Warranty
                  </td>
                ))}
              </tr>
              <tr className="bg-gray-50">
                <td className="p-6 font-semibold">Return Policy</td>
                {selectedProducts.map((product) => (
                  <td key={product.id} className="p-6 text-center">
                    30 Days Return
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
