import { prisma } from '@/lib/prisma'
import { formatPrice } from '@/lib/razorpay'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
          Orders
        </h1>
        <p className="text-brown-warm text-sm mt-1">
          Manage customer orders ({orders.length} total)
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <ShoppingCart className="w-12 h-12 text-beige-dark mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-olive-dark mb-2">No orders yet</h2>
          <p className="text-brown-warm">Orders will appear here when customers start buying.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-beige/50">
                  <th className="text-left p-4 font-medium text-brown-warm">Order #</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Customer</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Contact</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Items</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Total</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Payment</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Status</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Date</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-beige-dark/50 hover:bg-beige/30"
                  >
                    <td className="p-4 font-medium text-olive-dark">
                      <Link href={`/admin/orders/${order.id}`} className="hover:underline">
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="p-4">
                      <p className="font-medium text-olive-dark">{order.customerName}</p>
                    </td>
                    <td className="p-4 text-brown-warm text-xs">
                      <p>{order.customerPhone}</p>
                      <p className="truncate max-w-[150px]">{order.customerEmail}</p>
                    </td>
                    <td className="p-4 text-brown-warm">{order.items.length}</td>
                    <td className="p-4 font-semibold text-olive-dark">
                      {formatPrice(order.total)}
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          order.paymentStatus === 'PAID'
                            ? 'bg-olive/10 text-olive'
                            : order.paymentStatus === 'PENDING'
                            ? 'bg-terracotta/10 text-terracotta'
                            : 'bg-red-50 text-red-500'
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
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
                    </td>
                    <td className="p-4 text-brown-warm text-xs">
                      {order.createdAt.toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="p-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-olive hover:underline text-xs font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
