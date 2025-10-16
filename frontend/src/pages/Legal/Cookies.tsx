import { Cookie, Settings } from 'lucide-react'

export default function Cookies() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
            <p className="text-gray-600 dark:text-gray-400">Last updated: January 2024</p>
          </div>

          <div className="space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Cookie className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">What Are Cookies?</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Cookies are small files stored on your device to improve your experience.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Settings className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">Types of Cookies</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We use essential, functional, and analytics cookies.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
