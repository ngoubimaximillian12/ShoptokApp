import { Link } from 'react-router-dom'
import { Home, Search, ArrowLeft } from 'lucide-react'
import Button from '@/components/common/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-500 to-pink-500 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-9xl font-display font-bold text-white mb-4">404</h1>
          <h2 className="text-4xl font-bold text-white mb-4">Page Not Found</h2>
          <p className="text-xl text-white/90 mb-8">
            Oops! The page you're looking for seems to have wandered off into the shopping aisle.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Button>
          </Link>
          <Link to="/products">
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary-600">
              <Search className="w-5 h-5 mr-2" />
              Browse Products
            </Button>
          </Link>
        </div>

        <button
          onClick={() => window.history.back()}
          className="mt-8 text-white/90 hover:text-white flex items-center gap-2 mx-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          Go back to previous page
        </button>

        <div className="mt-12 grid grid-cols-2 gap-6 max-w-md mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-3xl mb-2">🛍️</div>
            <p className="text-sm">Shop trending products</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <div className="text-3xl mb-2">📹</div>
            <p className="text-sm">Watch videos</p>
          </div>
        </div>
      </div>
    </div>
  )
}
