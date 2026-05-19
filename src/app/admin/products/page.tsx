import { prisma } from '@/lib/prisma'
import { formatPrice } from '@/lib/razorpay'
import Link from 'next/link'
import { Plus, Edit, Eye, Package } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      variants: { orderBy: { price: 'asc' } },
      _count: { select: { orderItems: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
            Products
          </h1>
          <p className="text-brown-warm text-sm mt-1">
            Manage your product catalog ({products.length} products)
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-primary text-sm py-2.5 px-5">
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <Package className="w-12 h-12 text-beige-dark mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-olive-dark mb-2">No products yet</h2>
          <p className="text-brown-warm mb-6">Create your first product to start selling.</p>
          <Link href="/admin/products/new" className="btn-primary">
            <Plus className="w-4 h-4" />
            Add Your First Product
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-beige/50">
                  <th className="text-left p-4 font-medium text-brown-warm">Product</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Category</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Variants</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Price Range</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Status</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Orders</th>
                  <th className="text-left p-4 font-medium text-brown-warm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const lowestPrice = product.variants[0]?.price || 0
                  const highestPrice =
                    product.variants[product.variants.length - 1]?.price || 0
                  const isPublished = product.published

                  return (
                    <tr
                      key={product.id}
                      className="border-t border-beige-dark/50 hover:bg-beige/30"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-beige overflow-hidden shrink-0">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-brown-warm/30 text-xs">
                                NB
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-olive-dark">{product.name}</p>
                            <p className="text-xs text-brown-warm">{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-brown-warm">{product.category || '—'}</td>
                      <td className="p-4 text-brown-warm">{product.variants.length}</td>
                      <td className="p-4 font-medium text-olive-dark">
                        {formatPrice(lowestPrice)}
                        {highestPrice > lowestPrice && ` — ${formatPrice(highestPrice)}`}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            isPublished
                              ? 'bg-olive/10 text-olive'
                              : 'bg-beige-dark text-brown-warm'
                          }`}
                        >
                          {isPublished ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="p-4 text-brown-warm">{product._count.orderItems}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="p-2 text-brown-warm hover:text-olive-dark hover:bg-beige rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/products/${product.slug}`}
                            target="_blank"
                            className="p-2 text-brown-warm hover:text-olive-dark hover:bg-beige rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
