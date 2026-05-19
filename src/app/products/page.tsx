import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import ProductCard from '@/components/products/ProductCard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Shop Millets',
  description: 'Browse our collection of premium traditional millets — foxtail, ragi, bajra, jowar and more.',
}

interface PageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const { category } = await searchParams

  const where: any = { published: true }
  if (category) where.category = category

  const products = await prisma.product.findMany({
    where,
    include: {
      variants: { orderBy: { price: 'asc' } },
    },
    orderBy: { createdAt: 'desc' },
  })

  // Get all categories for filter
  const categories = await prisma.product.findMany({
    where: { published: true },
    select: { category: true },
    distinct: ['category'],
  })

  return (
    <>
      {/* Page Header */}
      <section className="pt-28 pb-12 bg-gradient-to-b from-beige to-cream">
        <div className="container-wide">
          <div className="max-w-2xl">
            <Link
              href="/"
              className="text-sm text-brown-warm hover:text-olive-dark transition-colors mb-4 inline-block"
            >
              ← Back to Home
            </Link>
            <h1 className="font-display text-4xl md:text-5xl text-olive-dark font-bold mb-4">
              Our Millets
            </h1>
            <p className="text-brown-warm text-lg leading-relaxed">
              Every grain is sourced directly from traditional farmers who grow millets the way they have for generations — with care, patience, and respect for the land.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-cream border-b border-beige-dark sticky top-16 md:top-20 z-30">
        <div className="container-wide">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            <Link
              href="/products"
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                !category
                  ? 'bg-olive-dark text-cream'
                  : 'bg-beige text-brown-warm hover:bg-beige-dark'
              }`}
            >
              All Millets
            </Link>
            {categories.map((c) => (
              c.category && (
                <Link
                  key={c.category}
                  href={`/products?category=${c.category}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    category === c.category
                      ? 'bg-olive-dark text-cream'
                      : 'bg-beige text-brown-warm hover:bg-beige-dark'
                  }`}
                >
                  {c.category}
                </Link>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 md:py-16 bg-cream min-h-screen">
        <div className="container-wide">
          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-brown-warm text-lg">No products found in this category.</p>
              <Link href="/products" className="btn-outline mt-6 inline-flex">
                View All Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
