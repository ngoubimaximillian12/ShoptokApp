import { Link, useLocation } from 'react-router-dom'
import { Home, Video, ShoppingBag, User, TrendingUp } from 'lucide-react'

export default function BottomNav() {
  const location = useLocation()

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Video, label: 'Feed', path: '/feed' },
    { icon: ShoppingBag, label: 'Shop', path: '/products' },
    { icon: TrendingUp, label: 'Trending', path: '/leaderboards' },
    { icon: User, label: 'Profile', path: '/profile/johndoe' },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-40">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive
                  ? 'text-primary-600 dark:text-primary-500'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'animate-bounce-in' : ''}`} />
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
