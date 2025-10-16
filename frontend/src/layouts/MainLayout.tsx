import { Outlet } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BottomNav from '@/components/layout/BottomNav'
import InstallPrompt from '@/components/common/InstallPrompt'
import OfflineIndicator from '@/components/common/OfflineIndicator'
import SkipLink from '@/components/common/SkipLink'
import KeyboardShortcuts from '@/components/common/KeyboardShortcuts'
import PerformanceMonitor from '@/components/common/PerformanceMonitor'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <SkipLink />
      
      <div
        id="announcer"
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      />
      
      <Header />
      
      <main id="main-content" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>
      
      <Footer />
      <BottomNav />
      <InstallPrompt />
      <OfflineIndicator />
      <KeyboardShortcuts />
      <PerformanceMonitor />
    </div>
  )
}
