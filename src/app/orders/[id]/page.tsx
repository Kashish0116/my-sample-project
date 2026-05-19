export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { auth } from '@/lib/auth'
import { formatPrice } from '@/lib/razorpay'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { CheckCircle, Package, MapPin, CreditCard, ArrowRight, ShoppingBag } from 'lucide-react'

interface PageProps {
  params: Promise<{ id: string }>
}

export const metadata: Metadata = {
  title: 'Order Confirmation',
}

export default async function OrderPage({ params }: PageProps) {
  const { id } = await params
  const session = await auth()

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  })

  if (!order) notFound()

  const address: { line1: string; line2?: string; city: string; state: string; pincode: string } =
    typeof order.shippingAddress === 'string'
      ? JSON.parse(order.shippingAddress)
      : order.shippingAddress as any

  return (
    <>
      {/* Success Banner */}
      <section className="pt-28 pb-12 bg-gradient-to-b from-olive/5 to-cream">
        <div className="container-wide max-w-3xl text-center">
          <div className="w-16 h-16 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-olive" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-olive-dark mb-3">
            Order Confirmed! 🎉
          </h1>
          <p className="text-brown-warm text-lg mb-2">
            Thank you for your order, {order.customerName}!
          </p>
          <p className="text-brown-warm">
            Order Number:{' '}
            <span className="font-semibold text-olive-dark">{order.orderNumber}</span>
          </p>
          <p className="text-sm text-brown-warm mt-1">
            Placed on {formatDate(order.createdAt)}
          </p>

          <Link
            href="/products"
            className="btn-outline mt-8 inline-flex"
          >
            <ShoppingBag className="w-4 h-4" />
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Order Details */}
      <section className="pb-20 bg-cream">
        <div className="container-wide max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Items */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-olive" />
                Items Ordered
              </h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div>
                      <p className="font-medium text-olive-dark">{item.productName}</p>
                      <p className="text-brown-warm text-xs mt-0.5">
                        {item.variantName} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-olive-dark">
                      {formatPrice(item.total)}
                    </p>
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
                <div className="flex justify-between font-semibold text-olive-dark text-base border-t border-beige-dark pt-2 mt-2">
                  <span>Total</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6">
              {/* Shipping */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-olive" />
                  Shipping Address
                </h2>
                <div className="text-sm text-brown-warm space-y-1">
                  <p className="font-medium text-olive-dark">{order.customerName}</p>
                  <p>{address.line1}</p>
                  {address.line2 && <p>{address.line2}</p>}
                  <p>{address.city}, {address.state} - {address.pincode}</p>
                  <p className="mt-2">
                    <span className="font-medium">Phone:</span> {order.customerPhone}
                  </p>
                  <p>
                    <span className="font-medium">Email:</span> {order.customerEmail}
                  </p>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-olive" />
                  Payment
                </h2>
                <div className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-brown-warm">Method</span>
                    <span className="font-medium text-olive-dark">
                      {order.paymentMethod === 'razorpay' ? 'Online Payment' : 'Cash on Delivery'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brown-warm">Status</span>
                    <span
                      className={`font-medium ${
                        order.paymentStatus === 'PAID'
                          ? 'text-olive'
                          : order.paymentStatus === 'PENDING'
                          ? 'text-terracotta'
                          : 'text-red-500'
                      }`}
                    >
                      {order.paymentStatus === 'PAID'
                        ? 'Paid'
                        : order.paymentStatus === 'PENDING'
                        ? 'Pending'
                        : order.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Status */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-olive-dark mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-olive" />
                  Order Status
                </h2>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.orderStatus === 'DELIVERED'
                        ? 'bg-olive/10 text-olive'
                        : order.orderStatus === 'SHIPPED'
                        ? 'bg-blue-500/10 text-blue-600'
                        : order.orderStatus === 'CONFIRMED'
                        ? 'bg-terracotta/10 text-terracotta'
                        : 'bg-beige-dark text-brown-warm'
                    }`}
                  >
                    {order.orderStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
