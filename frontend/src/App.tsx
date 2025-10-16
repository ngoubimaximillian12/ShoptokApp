import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Provider } from 'react-redux'
import { store } from './store'
import { ThemeProvider } from './contexts/ThemeContext'

// Layouts (not lazy loaded as they're always needed)
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'
import AdminLayout from './layouts/AdminLayout'

// Loading Component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
)

// Lazy load all pages for better performance
const Login = lazy(() => import('./pages/Auth/Login'))
const Register = lazy(() => import('./pages/Auth/Register'))
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'))
const VerifyEmail = lazy(() => import('./pages/Auth/VerifyEmail'))
const TwoFactorSetup = lazy(() => import('./pages/Auth/TwoFactor/Setup'))

const Home = lazy(() => import('./pages/Home'))
const VideoFeed = lazy(() => import('./pages/Video/Feed'))
const VideoUpload = lazy(() => import('./pages/Video/Upload'))
const ProductBrowse = lazy(() => import('./pages/Product/Browse'))
const ProductDetail = lazy(() => import('./pages/Product/Detail'))
const ProductCompare = lazy(() => import('./pages/Product/Compare'))

const Cart = lazy(() => import('./pages/Shopping/Cart'))
const Checkout = lazy(() => import('./pages/Shopping/Checkout'))
const Orders = lazy(() => import('./pages/Shopping/Orders'))
const TrackingDetail = lazy(() => import('./pages/Order/TrackingDetail'))

const Profile = lazy(() => import('./pages/Profile/UserProfile'))
const EditProfile = lazy(() => import('./pages/Profile/EditProfile'))
const Followers = lazy(() => import('./pages/Profile/Followers'))

const LiveBrowse = lazy(() => import('./pages/Live/Browse'))
const LiveWatch = lazy(() => import('./pages/Live/Watch'))
const LiveBroadcast = lazy(() => import('./pages/Live/Broadcast'))

const SellerDashboard = lazy(() => import('./pages/Seller/Dashboard'))
const AddProduct = lazy(() => import('./pages/Seller/Products/AddProduct'))

const Rewards = lazy(() => import('./pages/Gamification/Rewards'))
const Leaderboards = lazy(() => import('./pages/Gamification/Leaderboards'))
const Challenges = lazy(() => import('./pages/Gamification/Challenges'))

const Settings = lazy(() => import('./pages/Settings'))
const PaymentMethods = lazy(() => import('./pages/Settings/PaymentMethods'))
const Addresses = lazy(() => import('./pages/Settings/Addresses'))

const AdminDashboard = lazy(() => import('./pages/Admin/Dashboard'))
const AdminReports = lazy(() => import('./pages/Admin/Reports'))
const AdminUsers = lazy(() => import('./pages/Admin/Users'))

const AffiliateDashboard = lazy(() => import('./pages/Affiliate/Dashboard'))
const CreateAffiliateLink = lazy(() => import('./pages/Affiliate/CreateLink'))

const Privacy = lazy(() => import('./pages/Legal/Privacy'))
const Terms = lazy(() => import('./pages/Legal/Terms'))
const CookiePolicy = lazy(() => import('./pages/Legal/Cookies'))

const Notifications = lazy(() => import('./pages/Notifications'))
const Activity = lazy(() => import('./pages/Activity'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const Search = lazy(() => import('./pages/Search'))
const Help = lazy(() => import('./pages/Help'))
const GiftStore = lazy(() => import('./pages/Gifts/Store'))
const NotFound = lazy(() => import('./pages/NotFound'))

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Router>
          <Toaster 
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#111827',
                color: '#fff',
              },
            }}
          />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Auth Routes */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/auth/verify-email" element={<VerifyEmail />} />
                <Route path="/auth/2fa/setup" element={<TwoFactorSetup />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="content" element={<AdminDashboard />} />
                <Route path="products" element={<AdminDashboard />} />
                <Route path="settings" element={<AdminDashboard />} />
              </Route>

              {/* Main Routes */}
              <Route element={<MainLayout />}>
                {/* Home & Feed */}
                <Route path="/" element={<Home />} />
                <Route path="/feed" element={<VideoFeed />} />
                <Route path="/upload" element={<VideoUpload />} />
                <Route path="/search" element={<Search />} />

                {/* Products */}
                <Route path="/products" element={<ProductBrowse />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/products/compare" element={<ProductCompare />} />

                {/* Shopping */}
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/orders/:orderId/tracking" element={<TrackingDetail />} />
                <Route path="/wishlist" element={<Wishlist />} />

                {/* Profile */}
                <Route path="/profile/:username" element={<Profile />} />
                <Route path="/profile/edit" element={<EditProfile />} />
                <Route path="/followers" element={<Followers />} />

                {/* Live Streaming */}
                <Route path="/live" element={<LiveBrowse />} />
                <Route path="/live/:id" element={<LiveWatch />} />
                <Route path="/live/broadcast" element={<LiveBroadcast />} />

                {/* Seller */}
                <Route path="/seller/dashboard" element={<SellerDashboard />} />
                <Route path="/seller/products/new" element={<AddProduct />} />

                {/* Affiliate */}
                <Route path="/affiliate/dashboard" element={<AffiliateDashboard />} />
                <Route path="/affiliate/create" element={<CreateAffiliateLink />} />

                {/* Gamification */}
                <Route path="/rewards" element={<Rewards />} />
                <Route path="/leaderboards" element={<Leaderboards />} />
                <Route path="/challenges" element={<Challenges />} />

                {/* Gifts */}
                <Route path="/gifts/store" element={<GiftStore />} />

                {/* Settings */}
                <Route path="/settings" element={<Settings />} />
                <Route path="/settings/payment-methods" element={<PaymentMethods />} />
                <Route path="/settings/addresses" element={<Addresses />} />

                {/* Legal */}
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<CookiePolicy />} />

                {/* Other */}
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/activity" element={<Activity />} />
                <Route path="/help" element={<Help />} />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Router>
      </ThemeProvider>
    </Provider>
  )
}

export default App
