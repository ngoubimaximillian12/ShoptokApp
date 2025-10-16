import { FileText, ShoppingBag, Users, Shield } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-gray-600 dark:text-gray-400">Last updated: January 2024</p>
          </div>

          <div className="space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">1. Acceptance of Terms</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                By using ShopTok, you agree to these terms.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">2. User Accounts</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                You are responsible for maintaining account security.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <ShoppingBag className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold">3. Purchases</h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                All sales are subject to our policies.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
