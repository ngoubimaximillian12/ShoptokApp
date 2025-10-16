import { Download, Printer, Mail } from 'lucide-react'
import Button from '@/components/common/Button'
import toast from 'react-hot-toast'
import { formatPrice, formatDate } from '@/utils/helpers'

interface InvoiceData {
  orderId: string
  orderDate: string
  customerName: string
  customerEmail: string
  shippingAddress: {
    line1: string
    line2?: string
    city: string
    state: string
    zip: string
    country: string
  }
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
  subtotal: number
  shipping: number
  tax: number
  total: number
}

export default function InvoiceGenerator({ invoice }: { invoice: InvoiceData }) {
  const handleDownload = () => {
    // In a real app, this would generate a PDF
    toast.success('Invoice downloaded!')
  }

  const handlePrint = () => {
    window.print()
  }

  const handleEmail = () => {
    toast.success('Invoice sent to your email!')
  }

  return (
    <div className="bg-white">
      {/* Action Buttons (Hide on print) */}
      <div className="print:hidden flex gap-3 mb-6">
        <Button onClick={handleDownload} className="flex-1">
          <Download className="w-4 h-4 mr-2" />
          Download PDF
        </Button>
        <Button variant="outline" onClick={handlePrint} className="flex-1">
          <Printer className="w-4 h-4 mr-2" />
          Print
        </Button>
        <Button variant="outline" onClick={handleEmail} className="flex-1">
          <Mail className="w-4 h-4 mr-2" />
          Email
        </Button>
      </div>

      {/* Invoice Content */}
      <div className="border rounded-xl p-8 print:border-0">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-primary-600 mb-2">ShopTok</h1>
            <p className="text-gray-600">123 Commerce Street</p>
            <p className="text-gray-600">New York, NY 10001</p>
            <p className="text-gray-600">support@shoptok.com</p>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold mb-2">INVOICE</h2>
            <p className="text-gray-600">Order #{invoice.orderId}</p>
            <p className="text-gray-600">{formatDate(invoice.orderDate)}</p>
          </div>
        </div>

        {/* Customer Info */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-2">Bill To:</h3>
            <p className="font-semibold">{invoice.customerName}</p>
            <p className="text-gray-600">{invoice.customerEmail}</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Ship To:</h3>
            <p className="text-gray-600">{invoice.shippingAddress.line1}</p>
            {invoice.shippingAddress.line2 && (
              <p className="text-gray-600">{invoice.shippingAddress.line2}</p>
            )}
            <p className="text-gray-600">
              {invoice.shippingAddress.city}, {invoice.shippingAddress.state} {invoice.shippingAddress.zip}
            </p>
            <p className="text-gray-600">{invoice.shippingAddress.country}</p>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full mb-8">
          <thead className="border-b-2 border-gray-300">
            <tr>
              <th className="text-left py-3">Item</th>
              <th className="text-center py-3">Quantity</th>
              <th className="text-right py-3">Price</th>
              <th className="text-right py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="py-3">{item.name}</td>
                <td className="text-center py-3">{item.quantity}</td>
                <td className="text-right py-3">{formatPrice(item.price)}</td>
                <td className="text-right py-3 font-semibold">
                  {formatPrice(item.price * item.quantity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end mb-8">
          <div className="w-64 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">{formatPrice(invoice.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping:</span>
              <span className="font-semibold">{formatPrice(invoice.shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax:</span>
              <span className="font-semibold">{formatPrice(invoice.tax)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t-2 border-gray-300">
              <span className="text-lg font-bold">Total:</span>
              <span className="text-lg font-bold text-primary-600">
                {formatPrice(invoice.total)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t pt-6 text-center text-gray-600 text-sm">
          <p className="mb-2">Thank you for your purchase!</p>
          <p>For questions about this invoice, please contact support@shoptok.com</p>
        </div>
      </div>
    </div>
  )
}
