import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/razorpay'

interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    shortDesc: string | null
    image: string | null
    category: string | null
    variants: {
      id: string
      name: string
      price: number
      compareAt: number | null
      stock: number
    }[]
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const lowestPrice = product.variants.reduce(
    (min, v) => (v.price < min ? v.price : min),
    product.variants[0]?.price || 0
  )
  const highestPrice = product.variants.reduce(
    (max, v) => (v.price > max ? v.price : max),
    product.variants[0]?.price || 0
  )

  const hasDiscount = product.variants.some(
    (v) => v.compareAt && v.compareAt > v.price
  )

  return (
    <Link href={`/products/${product.slug}`} className="product-card group">
      {/* Image */}
      <div className="aspect-square bg-beige overflow-hidden relative">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brown-warm/30">
            <span className="font-display text-4xl">NB</span>
          </div>
        )}

        {/* Category badge */}
        {product.category && (
          <span className="absolute top-3 left-3 badge-green text-xs">
            {product.category}
          </span>
        )}

        {hasDiscount && (
          <span className="absolute top-3 right-3 bg-terracotta text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            Sale
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-olive-dark mb-1.5 group-hover:text-terracotta transition-colors">
          {product.name}
        </h3>

        {product.shortDesc && (
          <p className="text-sm text-brown-warm line-clamp-2 mb-3">
            {product.shortDesc}
          </p>
        )}

        {/* Sizes/Variants */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.variants.slice(0, 4).map((v) => (
            <span
              key={v.id}
              className="text-xs bg-beige text-brown-warm px-2 py-0.5 rounded"
            >
              {v.name}
            </span>
          ))}
          {product.variants.length > 4 && (
            <span className="text-xs text-brown-warm">
              +{product.variants.length - 4} more
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-olive-dark">
            {formatPrice(lowestPrice)}
          </span>
          {highestPrice > lowestPrice && (
            <span className="text-sm text-brown-warm">
              — {formatPrice(highestPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
