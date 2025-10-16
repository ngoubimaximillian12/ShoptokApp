import { useState } from 'react'
import { Link2, Search, Copy, Check } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

export default function CreateAffiliateLink() {
  const navigate = useNavigate()
  const [step, setStep] = useState<'select' | 'customize' | 'complete'>('select')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [linkName, setLinkName] = useState('')
  const [customSlug, setCustomSlug] = useState('')
  const [generatedLink, setGeneratedLink] = useState('')

  const products = [
    { id: '1', name: 'Wireless Headphones', price: 299.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200', commission: 45 },
    { id: '2', name: 'Smart Watch', price: 399.99, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200', commission: 60 },
    { id: '3', name: 'Bluetooth Speaker', price: 129.99, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200', commission: 19.50 }
  ]

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleProductSelect = (product: any) => {
    setSelectedProduct(product)
    setLinkName(`${product.name} Affiliate Link`)
    setCustomSlug(product.name.toLowerCase().replace(/\s+/g, '-'))
    setStep('customize')
  }

  const handleGenerate = () => {
    const link = `shoptok.com/aff/${customSlug}-${Date.now().toString(36)}`
    setGeneratedLink(link)
    setStep('complete')
    toast.success('Affiliate link created!')
  }

  const copyLink = () => {
    navigator.clipboard.writeText(`https://${generatedLink}`)
    toast.success('Link copied to clipboard!')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Create Affiliate Link</h1>
          <p className="text-gray-600">Generate a unique link to earn commission</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[
            { step: 'select', label: 'Select Product' },
            { step: 'customize', label: 'Customize' },
            { step: 'complete', label: 'Complete' }
          ].map((s, index) => (
            <div key={s.step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step === s.step || ['select', 'customize', 'complete'].indexOf(step) > index
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {index + 1}
              </div>
              <span className={`ml-2 font-semibold ${
                step === s.step ? 'text-primary-600' : 'text-gray-600'
              }`}>
                {s.label}
              </span>
              {index < 2 && (
                <div className={`w-16 h-1 mx-4 ${
                  ['select', 'customize', 'complete'].indexOf(step) > index ? 'bg-primary-600' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Select Product */}
        {step === 'select' && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {filteredProducts.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleProductSelect(product)}
                  className="flex items-center gap-4 p-4 border-2 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
                >
                  <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{product.name}</h3>
                    <p className="text-primary-600 font-bold">${product.price}</p>
                    <p className="text-sm text-green-600 font-semibold">
                      Earn ${product.commission} per sale
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Customize */}
        {step === 'customize' && selectedProduct && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg mb-6">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-16 h-16 object-cover rounded" />
              <div>
                <h3 className="font-semibold">{selectedProduct.name}</h3>
                <p className="text-sm text-gray-600">Commission: ${selectedProduct.commission} (15%)</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Link Name</label>
                <input
                  type="text"
                  value={linkName}
                  onChange={(e) => setLinkName(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="My Affiliate Link"
                />
                <p className="text-xs text-gray-500 mt-1">This helps you identify the link in your dashboard</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Custom URL Slug (Optional)</label>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">shoptok.com/aff/</span>
                  <input
                    type="text"
                    value={customSlug}
                    onChange={(e) => setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                    className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="my-custom-link"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Use lowercase letters, numbers, and hyphens only</p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" onClick={() => setStep('select')} className="flex-1">
                Back
              </Button>
              <Button onClick={handleGenerate} className="flex-1">
                Generate Link
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Complete */}
        {step === 'complete' && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Link Created Successfully!</h2>
              <p className="text-gray-600">Your affiliate link is ready to share</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <label className="block text-sm font-medium mb-2">Your Affiliate Link</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={`https://${generatedLink}`}
                  readOnly
                  className="flex-1 px-4 py-3 bg-white border rounded-lg font-mono text-sm"
                />
                <Button onClick={copyLink}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-1">Commission Rate</p>
                <p className="text-2xl font-bold text-blue-600">15%</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-1">Per Sale</p>
                <p className="text-2xl font-bold text-green-600">${selectedProduct?.commission}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-1">Cookie Duration</p>
                <p className="text-2xl font-bold text-purple-600">30 days</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => navigate('/affiliate/dashboard')} className="flex-1">
                View Dashboard
              </Button>
              <Button onClick={() => { setStep('select'); setSelectedProduct(null) }} className="flex-1">
                Create Another
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
