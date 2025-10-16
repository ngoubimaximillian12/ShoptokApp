import { Shield, Eye, Lock, Database, UserCheck, Mail } from 'lucide-react'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-gray-600 dark:text-gray-400">Last updated: January 2024</p>
          </div>

          <div className="space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">1. Information We Collect</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                We collect information you provide directly to us, such as when you create an account, 
                make a purchase, or communicate with us.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">2. How We Use Your Information</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We use information to provide, maintain, and improve our services.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">3. Data Security</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We implement appropriate security measures to protect your information.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
