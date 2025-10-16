import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Package, MapPin, Check, Clock, Truck, Home, ArrowLeft } from 'lucide-react'
import Button from '@/components/common/Button'

export default function TrackingDetail() {
  const { orderId } = useParams()
  
  const trackingSteps = [
    { status: 'Order Placed', date: 'Jan 15, 2024 10:30 AM', completed: true, icon: Package },
    { status: 'Processing', date: 'Jan 15, 2024 11:00 AM', completed: true, icon: Clock },
    { status: 'Shipped', date: 'Jan 16, 2024 09:00 AM', completed: true, icon: Truck },
    { status: 'Out for Delivery', date: 'Jan 18, 2024 08:00 AM', completed: true, icon: MapPin },
    { status: 'Delivered', date: 'Expected: Jan 18, 2024', completed: false, icon: Home },
  ]

  const currentStep = trackingSteps.findIndex(step => !step.completed)

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/orders" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6">
          <ArrowLeft className="w-5 h-5" />
          Back to Orders
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Order #{orderId}</h1>
              <p className="text-gray-600">Estimated delivery: Jan 18, 2024</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-1">Tracking Number</div>
              <div className="font-mono font-semibold">TRK123456789</div>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="relative">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon
              const isCompleted = step.completed
              const isCurrent = index === currentStep

              return (
                <div key={index} className="flex gap-4 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isCompleted ? 'bg-green-500' : isCurrent ? 'bg-primary-600' : 'bg-gray-200'
                    }`}>
                      {isCompleted ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className={`w-6 h-6 ${isCurrent ? 'text-white' : 'text-gray-400'}`} />
                      )}
                    </div>
                    {index < trackingSteps.length - 1 && (
                      <div className={`w-0.5 h-16 ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`}></div>
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className={`font-semibold text-lg mb-1 ${isCurrent ? 'text-primary-600' : ''}`}>
                      {step.status}
                    </h3>
                    <p className="text-gray-600">{step.date}</p>
                    {isCurrent && (
                      <p className="text-sm text-primary-600 mt-2">In Progress</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Live Tracking</h2>
          <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Map view coming soon</p>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Order Items</h2>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={`https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop`}
                  alt="Product"
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Wireless Headphones</h3>
                  <p className="text-gray-600 text-sm">Quantity: 1</p>
                  <p className="font-bold text-primary-600 mt-2">$129.99</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 mb-4">Need help with your order?</p>
          <Button variant="outline">Contact Support</Button>
        </div>
      </div>
    </div>
  )
}
