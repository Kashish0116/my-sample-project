import { prisma } from '@/lib/prisma'
import { formatPrice } from '@/lib/razorpay'
import Link from 'next/link'
import {
  Package,
  ShoppingCart,
  FileText,
  TrendingUp,
  DollarSign,
  Clock,
  ArrowRight,
  AlertCircle,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  // Get stats
  const [productCount, orderCount, blogCount, recentOrders] = await Promise.all([
    prisma.product.count({ where: { published: true } }),
    prisma.order.count(),
    prisma.blogPost.count({ where: { published: true } }),
    prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: { items: true },
    }),
  ])

  const totalRevenue = await prisma.order.aggregate({
    _sum: { total: true },
    where: { paymentStatus: { in: ['PAID', 'PENDING'] } },
  })

  const pendingOrders = await prisma.order.count({
    where: { orderStatus: 'PENDING' },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
            Dashboard
          </h1>
          <p className="text-brown-warm text-sm mt-1">
            Welcome to your admin panel — manage your store here.
          </p>
        </div>
        <Link href="/" className="text-sm text-olive hover:underline hidden sm:block">
          View Store →
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Package}
          label="Products"
          value={productCount.toString()}
          color="text-olive"
          bg="bg-olive/5"
          href="/admin/products"
        />
        <StatCard
          icon={ShoppingCart}
          label="Total Orders"
          value={orderCount.toString()}
          color="text-terracotta"
          bg="bg-terracotta/5"
          href="/admin/orders"
        />
        <StatCard
          icon={DollarSign}
          label="Revenue"
          value={formatPrice(totalRevenue._sum.total || 0)}
          color="text-green-600"
          bg="bg-green-50"
          href="/admin/orders"
        />
        <StatCard
          icon={Clock}
          label="Pending Orders"
          value={pendingOrders.toString()}
          color={pendingOrders > 0 ? 'text-terracotta' : 'text-brown-warm'}
          bg={pendingOrders > 0 ? 'bg-terracotta/5' : 'bg-beige'}
          href="/admin/orders"
        />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-beige-dark">
          <h2 className="font-display text-lg font-bold text-olive-dark flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-olive" />
            Recent Orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-sm text-olive hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-6 text-center text-brown-warm text-sm">
            No orders yet. Share your store with customers!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-beige/50">
                  <th className="text-left p-4 font-medium text-brown-warm">Order #</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Customer</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Items</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Total</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Status</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Date</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Payment</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-t border-beige-dark/50 hover:bg-beige/30">
                    <td className="p-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="font-medium text-olive hover:underline"
                      >
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="p-4 text-brown-warm">{order.customerName}</td>
                    <td className="p-4 text-brown-warm">{order.items.length}</td>
                    <td className="p-4 font-medium text-olive-dark">
                      {formatPrice(order.total)}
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
                      })}
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs font-medium ${
                          order.paymentStatus === 'PAID'
                            ? 'text-olive'
                            : order.paymentStatus === 'PENDING'
                            ? 'text-terracotta'
                            : 'text-red-500'
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        <Link
          href="/admin/products/new"
          className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-beige-dark/50 hover:border-olive/30 text-center"
        >
          <Package className="w-8 h-8 text-olive mx-auto mb-3" />
          <h3 className="font-display text-lg font-semibold text-olive-dark">Add Product</h3>
          <p className="text-sm text-brown-warm mt-1">Create a new product listing</p>
        </Link>
        <Link
          href="/admin/orders"
          className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-beige-dark/50 hover:border-olive/30 text-center"
        >
          <ShoppingCart className="w-8 h-8 text-terracotta mx-auto mb-3" />
          <h3 className="font-display text-lg font-semibold text-olive-dark">Manage Orders</h3>
          <p className="text-sm text-brown-warm mt-1">View and update order status</p>
        </Link>
        <Link
          href="/admin/blog/new"
          className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-beige-dark/50 hover:border-olive/30 text-center"
        >
          <FileText className="w-8 h-8 text-olive mx-auto mb-3" />
          <h3 className="font-display text-lg font-semibold text-olive-dark">Write Blog</h3>
          <p className="text-sm text-brown-warm mt-1">Publish a new article</p>
        </Link>
      </div>
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bg,
  href,
}: {
  icon: any
  label: string
  value: string
  color: string
  bg: string
  href: string
}) {
  return (
    <Link href={href} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
      <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <p className="text-2xl font-bold text-olive-dark">{value}</p>
      <p className="text-sm text-brown-warm mt-1">{label}</p>
    </Link>
  )
}
