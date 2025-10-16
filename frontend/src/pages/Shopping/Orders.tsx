import { useState } from 'react'
import { Package, Truck, CheckCircle, X, Eye, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '@/components/common/Button'
import InvoiceGenerator from '@/components/order/InvoiceGenerator'
import { formatPrice, formatDate } from '@/utils/helpers'

interface Order {
  id: string
  orderNumber: string
  date: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: Array<{
    id: string
    name: string
    image: string
    quantity: number
    price: number
  }>
  subtotal: number
  shipping: number
  tax: number
  total: number
  shippingAddress: {
    name: string
    line1: string
    line2?: string
    city: string
    state: string
    zip: string
    country: string
  }
  customerEmail: string
}

export default function Orders() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'shipped' | 'delivered'>('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showInvoice, setShowInvoice] = useState(false)

  const orders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD-2024-001234',
      date: '2024-01-15T10:30:00',
      status: 'delivered',
      items: [
        {
          id: '1',
          name: 'Wireless Noise-Canceling Headphones',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100',
          quantity: 1,
          price: 299.99
        },
        {
          id: '2',
          name: 'Premium Smartphone Case',
          image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=100',
          quantity: 2,
          price: 29.99
        }
      ],
      subtotal: 359.97,
      shipping: 0,
      tax: 32.40,
      total: 392.37,
      shippingAddress: {
        name: 'John Doe',
        line1: '123 Main Street',
        line2: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'United States'
      },
      customerEmail: 'john.doe@example.com'
    },
    {
      id: '2',
      orderNumber: 'ORD-2024-001235',
      date: '2024-01-18T14:20:00',
      status: 'shipped',
      items: [
        {
          id: '3',
          name: 'Smart Watch Pro',
          image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=100',
          quantity: 1,
          price: 399.99
        }
      ],
      subtotal: 399.99,
      shipping: 0,
      tax: 36.00,
      total: 435.99,
      shippingAddress: {
        name: 'John Doe',
        line1: '123 Main Street',
        line2: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'United States'
      },
      customerEmail: 'john.doe@example.com'
    },
    {
      id: '3',
      orderNumber: 'ORD-2024-001236',
      date: '2024-01-20T09:15:00',
      status: 'processing',
      items: [
        {
          id: '4',
          name: 'Wireless Keyboard & Mouse Combo',
          image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=100',
          quantity: 1,
          price: 89.99
        }
      ],
      subtotal: 89.99,
      shipping: 5.99,
      tax: 8.10,
      total: 104.08,
      shippingAddress: {
        name: 'John Doe',
        line1: '123 Main Street',
        line2: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'United States'
      },
      customerEmail: 'john.doe@example.com'
    }
  ]

  const statusConfig = {
    pending: { icon: Package, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Pending' },
    processing: { icon: Package, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Processing' },
    shipped: { icon: Truck, color: 'text-purple-600', bg: 'bg-purple-100', label: 'Shipped' },
    delivered: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Delivered' },
    cancelled: { icon: X, color: 'text-red-600', bg: 'bg-red-100', label: 'Cancelled' }
  }

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeTab)

  const handleViewInvoice = (order: Order) => {
    setSelectedOrder(order)
    setShowInvoice(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Orders</h1>
          <p className="text-gray-600">Track and manage your orders</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex overflow-x-auto">
            {[
              { key: 'all', label: 'All Orders' },
              { key: 'pending', label: 'Pending' },
              { key: 'shipped', label: 'Shipped' },
              { key: 'delivered', label: 'Delivered' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.key
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {tab.key !== 'all' && (
                  <span className="ml-2 px-2 py-0.5 bg-gray-100 rounded-full text-xs">
                    {orders.filter(o => o.status === tab.key).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No orders found</h3>
            <p className="text-gray-600 mb-6">You haven't placed any orders yet</p>
            <Link to="/products">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const StatusIcon = statusConfig[order.status].icon
              
              return (
                <div key={order.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                  {/* Order Header */}
                  <div className="p-6 border-b bg-gray-50">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-lg mb-1">Order #{order.orderNumber}</h3>
                        <p className="text-sm text-gray-600">
                          Placed on {formatDate(order.date)}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${statusConfig[order.status].bg}`}>
                          <StatusIcon className={`w-4 h-4 ${statusConfig[order.status].color}`} />
                          <span className={`text-sm font-semibold ${statusConfig[order.status].color}`}>
                            {statusConfig[order.status].label}
                          </span>
                        </div>
                        <p className="text-xl font-bold text-gray-900 mt-2">
                          {formatPrice(order.total)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-6">
                    <div className="space-y-4 mb-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{item.name}</h4>
                            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                            <p className="font-bold text-primary-600 mt-1">
                              {formatPrice(item.price)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t">
                      <Link to={`/orders/${order.id}/tracking`} className="flex-1">
                        <Button variant="outline" className="w-full">
                          <Eye className="w-4 h-4 mr-2" />
                          Track Order
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        onClick={() => handleViewInvoice(order)}
                        className="flex-1"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        View Invoice
                      </Button>
                      {order.status === 'delivered' && (
                        <Link to={`/products/${order.items[0].id}`} className="flex-1">
                          <Button className="w-full">
                            Write Review
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Invoice Modal */}
      {showInvoice && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-4xl w-full my-8">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold">Invoice</h2>
              <button
                onClick={() => {
                  setShowInvoice(false)
                  setSelectedOrder(null)
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6">
              <InvoiceGenerator
                invoice={{
                  orderId: selectedOrder.orderNumber,
                  orderDate: selectedOrder.date,
                  customerName: selectedOrder.shippingAddress.name,
                  customerEmail: selectedOrder.customerEmail,
                  shippingAddress: selectedOrder.shippingAddress,
                  items: selectedOrder.items,
                  subtotal: selectedOrder.subtotal,
                  shipping: selectedOrder.shipping,
                  tax: selectedOrder.tax,
                  total: selectedOrder.total
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
