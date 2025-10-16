import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    'Shop': [
      { label: 'Browse Products', path: '/products' },
      { label: 'Compare Products', path: '/products/compare' },
      { label: 'Wishlist', path: '/wishlist' },
      { label: 'Cart', path: '/cart' },
    ],
    'Discover': [
      { label: 'Video Feed', path: '/feed' },
      { label: 'Live Streams', path: '/live' },
      { label: 'Leaderboards', path: '/leaderboards' },
      { label: 'Challenges', path: '/challenges' },
    ],
    'Earn': [
      { label: 'Sell Products', path: '/seller/dashboard' },
      { label: 'Affiliate Program', path: '/affiliate/dashboard' },
      { label: 'Rewards', path: '/rewards' },
      { label: 'Gift Store', path: '/gifts/store' },
    ],
    'Support': [
      { label: 'Help Center', path: '/help' },
      { label: 'Orders', path: '/orders' },
      { label: 'Settings', path: '/settings' },
      { label: 'Contact Us', path: '/help' },
    ],
  }

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold">ShopTok</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              The future of social shopping. Discover, shop, and share amazing products.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 ShopTok. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/help" className="text-gray-400 hover:text-white text-sm">
              Privacy Policy
            </Link>
            <Link to="/help" className="text-gray-400 hover:text-white text-sm">
              Terms of Service
            </Link>
            <Link to="/help" className="text-gray-400 hover:text-white text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
