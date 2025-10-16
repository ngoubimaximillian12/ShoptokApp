import Button from "@/components/common/Button"
import { useState } from 'react'
import { Search as SearchIcon, X, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockProducts, mockVideos, mockUser } from '@/utils/mockData'
import ProductCard from '@/components/product/ProductCard'
import Avatar from '@/components/common/Avatar'

export default function Search() {
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [searchHistory] = useState(['Headphones', 'Smart Watch', 'Fashion'])

  const trending = ['Winter Fashion', 'Tech Gadgets', 'Home Decor', 'Beauty Products']

  const hasResults = query.length > 0

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, videos, users..."
              className="w-full pl-14 pr-12 py-4 text-lg border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>

        {!hasResults ? (
          <div>
            {/* Search History */}
            {searchHistory.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Recent Searches</h2>
                <div className="flex flex-wrap gap-3">
                  {searchHistory.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => setQuery(term)}
                      className="px-4 py-2 bg-white rounded-full hover:bg-gray-100 transition-colors flex items-center gap-2"
                    >
                      <SearchIcon className="w-4 h-4 text-gray-400" />
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trending Searches */}
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary-600" />
                Trending Now
              </h2>
              <div className="grid md:grid-cols-2 gap-3">
                {trending.map((term, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(term)}
                    className="px-6 py-4 bg-white rounded-lg hover:shadow-md transition-all text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold group-hover:text-primary-600">{term}</span>
                      <span className="text-sm text-gray-500">#{i + 1}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            {/* Tabs */}
            <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide">
              {['all', 'products', 'videos', 'users'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-full capitalize whitespace-nowrap transition-all ${
                    activeTab === tab
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="space-y-8">
              {/* Products */}
              {(activeTab === 'all' || activeTab === 'products') && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Products</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {mockProducts.slice(0, 4).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              )}

              {/* Videos */}
              {(activeTab === 'all' || activeTab === 'videos') && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Videos</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {mockVideos.map((video) => (
                      <Link key={video.id} to="/feed" className="group">
                        <div className="relative aspect-[9/16] rounded-lg overflow-hidden">
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <p className="absolute bottom-2 left-2 right-2 text-white text-sm font-medium line-clamp-2">
                            {video.title}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Users */}
              {(activeTab === 'all' || activeTab === 'users') && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Users</h2>
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <Link
                        key={i}
                        to={`/profile/user${i}`}
                        className="flex items-center gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-shadow"
                      >
                        <Avatar src={`https://i.pravatar.cc/150?img=${i}`} size="lg" verified={i === 1} />
                        <div className="flex-1">
                          <h3 className="font-bold text-lg">@user_{i}</h3>
                          <p className="text-gray-600">Content Creator</p>
                        </div>
                        <Button size="sm">Follow</Button>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
