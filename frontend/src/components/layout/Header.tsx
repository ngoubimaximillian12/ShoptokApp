import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  ShoppingCart, User, Bell, Search, Menu, X, Home, Video, ShoppingBag,
  Radio, TrendingUp, Gift, Settings, Heart, DollarSign, Shield, Award,
  HelpCircle, LogOut, Upload, Activity as ActivityIcon
} from 'lucide-react'
import Button from '../common/Button'
import ThemeToggle from '../common/ThemeToggle'
import VisuallyHidden from '../common/VisuallyHidden'
import { useAppSelector } from '@/store/hooks'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const cartItems = useAppSelector((state) => state.cart.items)
  const notificationCount = 5

  const mainNavItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Feed', path: '/feed', icon: Video },
    { label: 'Products', path: '/products', icon: ShoppingBag },
    { label: 'Live', path: '/live', icon: Radio },
    { label: 'Leaderboard', path: '/leaderboards', icon: TrendingUp },
  ]

  const userMenuItems = [
    { label: 'Profile', path: '/profile/johndoe', icon: User },
    { label: 'Activity', path: '/activity', icon: ActivityIcon },
    { label: 'Wishlist', path: '/wishlist', icon: Heart },
    { label: 'Orders', path: '/orders', icon: ShoppingBag },
    { label: 'Seller Dashboard', path: '/seller/dashboard', icon: ShoppingBag },
    { label: 'Affiliate', path: '/affiliate/dashboard', icon: DollarSign },
    { label: 'Rewards', path: '/rewards', icon: Award },
    { label: 'Challenges', path: '/challenges', icon: TrendingUp },
    { label: 'Gifts', path: '/gifts/store', icon: Gift },
    { label: 'Settings', path: '/settings', icon: Settings },
    { label: 'Help', path: '/help', icon: HelpCircle },
    { label: 'Admin Panel', path: '/admin/dashboard', icon: Shield, admin: true },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm" role="banner">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" aria-label="ShopTok Home">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-pink-500 rounded-lg flex items-center justify-center" aria-hidden="true">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white hidden sm:block">ShopTok</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {mainNavItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:ring-2 focus:ring-primary-500"
                  aria-label={item.label}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3" role="toolbar" aria-label="User actions">
            <ThemeToggle />
            
            <button 
              onClick={() => navigate('/search')} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full focus:ring-2 focus:ring-primary-500"
              aria-label="Search"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <Button 
              onClick={() => navigate('/upload')} 
              size="sm" 
              className="hidden sm:flex items-center gap-2"
              aria-label="Upload video"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              Upload
            </Button>

            <button 
              onClick={() => navigate('/notifications')} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full relative focus:ring-2 focus:ring-primary-500"
              aria-label={`Notifications, ${notificationCount} unread`}
            >
              <Bell className="w-5 h-5" aria-hidden="true" />
              {notificationCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center" aria-hidden="true">
                  {notificationCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => navigate('/cart')} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full relative focus:ring-2 focus:ring-primary-500"
              aria-label={`Shopping cart, ${cartItems.length} items`}
            >
              <ShoppingCart className="w-5 h-5" aria-hidden="true" />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center" aria-hidden="true">
                  {cartItems.length}
                </span>
              )}
            </button>

            <div className="relative">
              <button 
                onClick={() => setProfileMenuOpen(!profileMenuOpen)} 
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full focus:ring-2 focus:ring-primary-500"
                aria-label="User menu"
                aria-expanded={profileMenuOpen}
                aria-haspopup="true"
              >
                <User className="w-5 h-5" aria-hidden="true" />
              </button>

              {profileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileMenuOpen(false)} aria-hidden="true" />
                  <div 
                    className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 py-2"
                    role="menu"
                    aria-label="User menu"
                  >
                    <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                      <p className="font-semibold">John Doe</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">@johndoe</p>
                    </div>
                    {userMenuItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setProfileMenuOpen(false)}
                          className={`flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-2 focus:ring-primary-500 ${
                            item.admin ? 'text-purple-600 dark:text-purple-400' : ''
                          }`}
                          role="menuitem"
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                          <span className="text-sm">{item.label}</span>
                        </Link>
                      )
                    })}
                    <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
                      <button
                        onClick={() => navigate('/login')}
                        className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-red-600 dark:text-red-400 w-full focus:ring-2 focus:ring-primary-500"
                        role="menuitem"
                      >
                        <LogOut className="w-4 h-4" aria-hidden="true" />
                        <span className="text-sm">Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full focus:ring-2 focus:ring-primary-500"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800" aria-label="Mobile navigation">
          <div className="p-4 space-y-2">
            {mainNavItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-2 focus:ring-primary-500"
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
            <hr className="my-2 border-gray-200 dark:border-gray-700" />
            {userMenuItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-2 focus:ring-primary-500 ${
                    item.admin ? 'text-purple-600 dark:text-purple-400' : ''
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </header>
  )
}
