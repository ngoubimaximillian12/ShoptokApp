import { useState } from 'react'
import { Search, ChevronRight, ChevronDown, MessageCircle, Mail, Phone } from 'lucide-react'
import Button from '@/components/common/Button'

export default function Help() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedCategory, setExpandedCategory] = useState<string | null>('getting-started')
  const [expandedArticle, setExpandedArticle] = useState<string | null>(null)

  const categories = [
    {
      id: 'getting-started',
      title: '🚀 Getting Started',
      articleCount: 8,
      articles: [
        { id: '1', title: 'How to create an account', content: 'To create an account, click the "Sign Up" button in the top right corner...' },
        { id: '2', title: 'Setting up your profile', content: 'Navigate to Profile > Edit Profile to customize your account...' },
        { id: '3', title: 'How to upload your first video', content: 'Click the Upload button and select your video file...' },
        { id: '4', title: 'Understanding the feed', content: 'The feed shows personalized content based on your interests...' }
      ]
    },
    {
      id: 'orders',
      title: '📦 Orders & Shipping',
      articleCount: 12,
      articles: [
        { id: '5', title: 'How to place an order', content: 'Add items to cart and proceed to checkout...' },
        { id: '6', title: 'Tracking your order', content: 'View order status in Orders > Track Order...' },
        { id: '7', title: 'Shipping times and costs', content: 'Standard shipping takes 5-7 business days...' },
        { id: '8', title: 'International shipping', content: 'We ship to over 100 countries worldwide...' }
      ]
    },
    {
      id: 'payments',
      title: '💳 Payments',
      articleCount: 6,
      articles: [
        { id: '9', title: 'Accepted payment methods', content: 'We accept Visa, Mastercard, PayPal, and more...' },
        { id: '10', title: 'Payment security', content: 'All transactions are encrypted and secure...' },
        { id: '11', title: 'Adding a payment method', content: 'Go to Settings > Payment Methods...' }
      ]
    },
    {
      id: 'returns',
      title: '↩️ Returns & Refunds',
      articleCount: 7,
      articles: [
        { id: '12', title: 'Return policy', content: 'Items can be returned within 30 days...' },
        { id: '13', title: 'How to start a return', content: 'Go to Orders and click "Return Item"...' },
        { id: '14', title: 'Refund processing times', content: 'Refunds take 5-10 business days...' }
      ]
    },
    {
      id: 'account',
      title: '⚙️ Account Settings',
      articleCount: 9,
      articles: [
        { id: '15', title: 'Changing your password', content: 'Go to Settings > Security to update password...' },
        { id: '16', title: 'Privacy settings', content: 'Control who can see your content...' },
        { id: '17', title: 'Notification preferences', content: 'Manage email and push notifications...' }
      ]
    },
    {
      id: 'selling',
      title: '🏪 Selling on ShopTok',
      articleCount: 15,
      articles: [
        { id: '18', title: 'Becoming a seller', content: 'Apply to become a seller in Seller Dashboard...' },
        { id: '19', title: 'Listing products', content: 'Add new products with photos and descriptions...' },
        { id: '20', title: 'Managing orders', content: 'View and fulfill customer orders...' },
        { id: '21', title: 'Seller fees and payouts', content: 'Learn about commission rates and payment schedule...' }
      ]
    }
  ]

  const filteredCategories = categories.map(category => ({
    ...category,
    articles: category.articles.filter(article =>
      searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.articles.length > 0)

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
          <p className="text-gray-600 mb-8">Search for answers or browse our help topics</p>
          
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="divide-y">
                {filteredCategories.map((category) => (
                  <div key={category.id}>
                    <button
                      onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{category.title.split(' ')[0]}</span>
                        <div className="text-left">
                          <h3 className="font-bold">{category.title.split(' ').slice(1).join(' ')}</h3>
                          <p className="text-sm text-gray-600">{category.articleCount} articles</p>
                        </div>
                      </div>
                      {expandedCategory === category.id ? (
                        <ChevronDown className="w-5 h-5" />
                      ) : (
                        <ChevronRight className="w-5 h-5" />
                      )}
                    </button>

                    {expandedCategory === category.id && (
                      <div className="px-6 pb-4 bg-gray-50">
                        {category.articles.map((article) => (
                          <div key={article.id} className="mb-2">
                            <button
                              onClick={() => setExpandedArticle(expandedArticle === article.id ? null : article.id)}
                              className="w-full text-left px-4 py-3 bg-white rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-between"
                            >
                              <span className="font-medium">{article.title}</span>
                              {expandedArticle === article.id ? (
                                <ChevronDown className="w-4 h-4" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </button>
                            
                            {expandedArticle === article.id && (
                              <div className="px-4 py-3 bg-gray-50 text-gray-700 text-sm rounded-b-lg">
                                {article.content}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-bold text-lg mb-4">Still need help?</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <MessageCircle className="w-5 h-5 mr-3" />
                  Live Chat
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="w-5 h-5 mr-3" />
                  Email Support
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-5 h-5 mr-3" />
                  Call Us
                </Button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-50 to-pink-50 rounded-xl p-6">
              <h3 className="font-bold mb-2">💬 Community Forum</h3>
              <p className="text-sm text-gray-700 mb-4">
                Get help from other ShopTok users in our community forum.
              </p>
              <Button className="w-full">Visit Forum</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
