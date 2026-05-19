'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { formatPrice } from '@/lib/razorpay'
import { formatDate } from '@/lib/utils'
import { ArrowLeft, Package, MapPin, CreditCard, Phone, Mail } from 'lucide-react'

const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const
const PAYMENT_STATUSES = ['PENDING', 'PAID', 'FAILED', 'REFUNDED'] as const

interface OrderData {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: any
  paymentMethod: string
  paymentStatus: string
  orderStatus: string
  subtotal: number
  shippingCost: number
  total: number
  notes: string | null
  createdAt: Date
  items: {
    id: string
    productName: string
    variantName: string
    quantity: number
    price: number
    total: number
  }[]
}

export default function OrderDetailClient({ order: initialOrder }: { order: OrderData }) {
  const router = useRouter()
  const [order, setOrder] = useState(initialOrder)
  const [loading, setLoading] = useState(false)

  const address = order.shippingAddress as {
    line1: string
    line2?: string
    city: string
    state: string
    pincode: string
  }

  const updateStatus = async (field: 'orderStatus' | 'paymentStatus', value: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: value }),
      })

      if (!res.ok) throw new Error('Failed to update')

      setOrder({ ...order, [field]: value })
      toast.success(`${field === 'orderStatus' ? 'Order' : 'Payment'} status updated!`)
      router.refresh()
    } catch {
      toast.error('Failed to update status')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/orders"
          className="p-2 text-brown-warm hover:text-olive-dark hover:bg-beige rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
            Order {order.orderNumber}
          </h1>
          <p className="text-brown-warm text-sm mt-1">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-olive" />
              Items
            </h2>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center py-2 border-b border-beige-dark/50 last:border-0"
                >
                  <div>
                    <p className="font-medium text-olive-dark">{item.productName}</p>
                    <p className="text-sm text-brown-warm">
                      {item.variantName} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold text-olive-dark">{formatPrice(item.total)}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-beige-dark mt-4 pt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-brown-warm">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-brown-warm">
                <span>Shipping</span>
                <span>{order.shippingCost === 0 ? 'FREE' : formatPrice(order.shippingCost)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-olive-dark border-t border-beige-dark pt-2 mt-2">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-olive" />
              Customer & Shipping
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-brown-warm text-xs">Name</p>
                <p className="font-medium text-olive-dark">{order.customerName}</p>
              </div>
              <div>
                <p className="text-brown-warm text-xs flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Email
                </p>
                <p className="font-medium text-olive-dark">{order.customerEmail}</p>
              </div>
              <div>
                <p className="text-brown-warm text-xs flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Phone
                </p>
                <p className="font-medium text-olive-dark">{order.customerPhone}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-brown-warm text-xs">Shipping Address</p>
                <p className="font-medium text-olive-dark">
                  {address.line1}
                  {address.line2 && `, ${address.line2}`}
                  <br />
                  {address.city}, {address.state} - {address.pincode}
                </p>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-olive-dark mb-4">Notes</h2>
            <textarea
              className="input-field min-h-[100px] resize-y"
              placeholder="Add internal notes about this order..."
              defaultValue={order.notes || ''}
              onBlur={async (e) => {
                try {
                  await fetch(`/api/orders/${order.id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ notes: e.target.value }),
                  })
                } catch {
                  // silent
                }
              }}
            />
          </div>
        </div>

        {/* Status Controls */}
        <div className="space-y-6">
          {/* Order Status */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-olive" />
              Order Status
            </h2>
            <div className="space-y-2">
              {ORDER_STATUSES.map((status) => (
                <button
                  key={status}
                  onClick={() => updateStatus('orderStatus', status)}
                  disabled={loading || order.orderStatus === status}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    order.orderStatus === status
                      ? 'bg-olive-dark text-cream'
                      : 'bg-beige/50 text-brown-warm hover:bg-beige'
                  } disabled:opacity-60`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Status */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-olive" />
              Payment Status
            </h2>
            <div className="space-y-2">
              {PAYMENT_STATUSES.map((status) => (
                <button
                  key={status}
                  onClick={() => updateStatus('paymentStatus', status)}
                  disabled={loading || order.paymentStatus === status}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    order.paymentStatus === status
                      ? 'bg-olive-dark text-cream'
                      : 'bg-beige/50 text-brown-warm hover:bg-beige'
                  } disabled:opacity-60`}
                >
                  {status}
                </button>
              ))}
            </div>
            <p className="text-xs text-brown-warm mt-3">
              Method: {order.paymentMethod === 'razorpay' ? 'Online Payment' : 'Cash on Delivery'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
