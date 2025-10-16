import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Play, ShoppingBag, Zap, Users, TrendingUp, Award, Gift, Star, Eye, Heart, MessageCircle, Crown, Trophy, Flame } from 'lucide-react'
import { mockProducts, mockVideos, mockLiveStreams, mockUser } from '@/utils/mockData'
import ProductCard from '@/components/product/ProductCard'
import Button from '@/components/common/Button'
import Avatar from '@/components/common/Avatar'
import { formatNumber, formatPrice } from '@/utils/helpers'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function Home() {
  const [activeTab, setActiveTab] = useState('all')
  const [flashSaleTime, setFlashSaleTime] = useState(3600)

  // Flash Sale Countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSaleTime((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const categories = [
    { name: 'Electronics', icon: '📱', count: 1234 },
    { name: 'Fashion', icon: '👗', count: 2345 },
    { name: 'Beauty', icon: '💄', count: 890 },
    { name: 'Home', icon: '��', count: 456 },
    { name: 'Sports', icon: '⚽', count: 678 },
    { name: 'Toys', icon: '🎮', count: 234 },
  ]

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Hero Section with Animated Background */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-pink-500 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Flame className="w-4 h-4 text-yellow-300" />
                <span className="text-sm font-medium">Trending #1 Social Commerce</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
                Shop, Watch, <br />
                <span className="text-yellow-300">Connect</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90">
                Discover products through engaging videos. Shop directly from your favorite creators.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/feed">
                  <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Videos
                  </Button>
                </Link>
                <Link to="/products">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 shadow-lg transition-all">
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Start Shopping
                  </Button>
                </Link>
              </div>

              {/* Live Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="space-y-1">
                  <div className="text-3xl md:text-4xl font-bold">1M+</div>
                  <div className="text-white/80 text-sm">Active Users</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl md:text-4xl font-bold">10K+</div>
                  <div className="text-white/80 text-sm">Products</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl md:text-4xl font-bold">50K+</div>
                  <div className="text-white/80 text-sm">Videos</div>
                </div>
              </div>
            </div>

            {/* Right - Floating Cards */}
            <div className="relative hidden md:block">
              <div className="relative z-10 animate-float">
                <img
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600"
                  alt="Shopping"
                  className="rounded-2xl shadow-2xl"
                />
                
                {/* Floating Sale Badge */}
                <div className="absolute -top-6 -right-6 bg-white text-gray-900 p-6 rounded-xl shadow-2xl animate-scale-in">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-pink-500 rounded-full flex items-center justify-center">
                      <Gift className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-2xl text-primary-600">50% OFF</div>
                      <div className="text-sm text-gray-600">Flash Sale Live</div>
                    </div>
                  </div>
                </div>

                {/* Floating User Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 px-6 py-4 rounded-xl shadow-2xl animate-slide-up">
                  <div className="flex items-center gap-3">
                    <Avatar src={mockUser.avatar} size="md" verified />
                    <div>
                      <div className="font-bold">@{mockUser.username}</div>
                      <div className="text-sm text-gray-600 flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        125K views
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sale Countdown */}
      <section className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Flame className="w-8 h-8 animate-pulse" />
              <div>
                <div className="font-bold text-lg">⚡ Flash Sale</div>
                <div className="text-sm text-white/80">Ends in {formatTime(flashSaleTime)}</div>
              </div>
            </div>
            <Link to="/products?sale=true">
              <Button className="bg-white text-red-600 hover:bg-gray-100">
                Shop Now →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* User Points & Gamification Bar */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-yellow-300" />
                </div>
                <div>
                  <div className="text-sm text-white/80">Your Level</div>
                  <div className="font-bold text-lg">{mockUser.level}</div>
                </div>
              </div>

              <div className="h-8 w-px bg-white/20"></div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                </div>
                <div>
                  <div className="text-sm text-white/80">Points</div>
                  <div className="font-bold text-lg">{formatNumber(mockUser.points)}</div>
                </div>
              </div>

              <div className="h-8 w-px bg-white/20"></div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-yellow-300" />
                </div>
                <div>
                  <div className="text-sm text-white/80">Badges</div>
                  <div className="font-bold text-lg">12</div>
                </div>
              </div>
            </div>

            <Link to="/rewards">
              <Button className="bg-white text-purple-600 hover:bg-gray-100">
                View Rewards
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name.toLowerCase()}`}
                className="group"
              >
                <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all transform hover:scale-105">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <div className="font-semibold text-gray-900">{category.name}</div>
                  <div className="text-sm text-gray-500">{formatNumber(category.count)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Live Streams */}
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
              <h2 className="text-3xl font-display font-bold">Live Now</h2>
            </div>
            <Link to="/live">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                View All
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockLiveStreams.map((stream) => (
              <Link key={stream.id} to={`/live/${stream.id}`} className="group">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src={stream.thumbnail}
                    alt={stream.title}
                    className="w-full aspect-video object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
                  
                  {/* Live Badge */}
                  <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span className="text-sm font-bold">LIVE</span>
                  </div>

                  {/* Viewers */}
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    <span className="text-sm font-medium">{formatNumber(stream.viewers)}</span>
                  </div>

                  {/* Bottom Info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-bold text-lg mb-2">{stream.title}</h3>
                    <div className="flex items-center gap-2">
                      <Avatar src={stream.user.avatar} size="sm" verified={stream.user.verified} />
                      <span className="text-sm">@{stream.user.username}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Videos */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Trending Videos</h2>
              <p className="text-gray-600">Videos everyone's watching</p>
            </div>
            <Link to="/feed">
              <Button variant="outline">Watch More</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockVideos.map((video) => (
              <Link key={video.id} to={`/feed`} className="group">
                <div className="relative rounded-xl overflow-hidden aspect-[9/16]">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent"></div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-primary-600 ml-1" />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center gap-4 text-white text-sm mb-2">
                      <span className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {formatNumber(video.likes)}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {formatNumber(video.comments)}
                      </span>
                    </div>
                    <p className="text-white text-sm font-medium line-clamp-2">{video.title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Trending Products</h2>
              <p className="text-gray-600">Hot items everyone's buying</p>
            </div>
            <Link to="/products">
              <Button variant="outline">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Why Choose ShopTok?</h2>
            <p className="text-xl text-gray-600">The future of social commerce</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-primary-50 to-pink-50 p-8 rounded-2xl hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Instant Discovery</h3>
              <p className="text-gray-600">Find products through engaging short videos. Shop what you see instantly with one tap.</p>
            </div>

            <div className="group bg-gradient-to-br from-secondary-50 to-blue-50 p-8 rounded-2xl hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Connect with Creators</h3>
              <p className="text-gray-600">Follow your favorite influencers, creators, and brands. Get personalized recommendations.</p>
            </div>

            <div className="group bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Live Shopping</h3>
              <p className="text-gray-600">Join live shopping streams and grab exclusive deals. Interactive shopping experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Creators */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Top Creators</h2>
              <p className="text-gray-600">Follow the best content creators</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Link key={i} to={`/profile/creator${i}`} className="text-center group">
                <div className="relative mb-3">
                  <Avatar
                    src={`https://i.pravatar.cc/150?img=${i}`}
                    size="xl"
                    verified
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-primary-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {i}
                  </div>
                </div>
                <div className="font-semibold text-gray-900 group-hover:text-primary-600">@creator{i}</div>
                <div className="text-sm text-gray-500">{formatNumber(12000 * i)} followers</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 via-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Join millions discovering amazing products, earning rewards, and connecting with creators
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100 shadow-lg">
                Get Started Free
              </Button>
            </Link>
            <Link to="/feed">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 shadow-lg">
                Explore Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
