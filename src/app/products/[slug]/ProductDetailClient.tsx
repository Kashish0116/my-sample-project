'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/store/cart-context'
import { formatPrice } from '@/lib/razorpay'
import { formatDate } from '@/lib/utils'
import { Minus, Plus, ShoppingBag, ArrowLeft, Check, ChevronDown, ChevronUp, Wheat, Leaf, Heart, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import ProductCard from '@/components/products/ProductCard'
import { cn } from '@/lib/utils'

interface ProductData {
  id: string
  name: string
  slug: string
  description: string
  shortDesc: string | null
  category: string | null
  image: string | null
  images: any
  nutritionInfo: {
    calories: number | null
    protein: string | null
    fiber: string | null
    iron: string | null
    calcium: string | null
    carbs: string | null
    fat: string | null
  } | null
  variants: {
    id: string
    name: string
    weight: string | null
    price: number
    compareAt: number | null
    stock: number
  }[]
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: ProductData
  relatedProducts: any[]
}) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0])
  const [quantity, setQuantity] = useState(1)
  const [showNutrition, setShowNutrition] = useState(false)
  const { addItem } = useCart()

  const hasDiscount =
    selectedVariant.compareAt && selectedVariant.compareAt > selectedVariant.price
  const discountPercent = hasDiscount
    ? Math.round(
        (1 - selectedVariant.price / selectedVariant.compareAt!) * 100
      )
    : 0

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      productSlug: product.slug,
      productName: product.name,
      variantName: selectedVariant.name,
      image: product.image || '',
      price: selectedVariant.price,
      quantity,
    })
    toast.success(`${product.name} (${selectedVariant.name}) added to cart!`)
  }

  return (
    <>
      {/* Breadcrumb */}
      <section className="pt-24 pb-4 bg-cream">
        <div className="container-wide">
          <div className="flex items-center gap-2 text-sm text-brown-warm">
            <Link href="/" className="hover:text-olive-dark transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-olive-dark transition-colors">Products</Link>
            <span>/</span>
            <span className="text-olive-dark font-medium">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <section className="pb-16 bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image */}
            <div className="aspect-square rounded-3xl overflow-hidden bg-beige relative">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brown-warm/30">
                  <span className="font-display text-6xl">NB</span>
                </div>
              )}
              {discountPercent > 0 && (
                <span className="absolute top-4 left-4 bg-terracotta text-white font-semibold px-4 py-1.5 rounded-full text-sm">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col">
              {product.category && (
                <span className="badge-green text-xs w-fit mb-3">
                  {product.category}
                </span>
              )}

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-olive-dark mb-4">
                {product.name}
              </h1>

              {product.shortDesc && (
                <p className="text-brown-warm text-base leading-relaxed mb-6">
                  {product.shortDesc}
                </p>
              )}

              {/* Price */}
              <div className="flex items-end gap-3 mb-6">
                <span className="text-3xl font-bold text-olive-dark">
                  {formatPrice(selectedVariant.price)}
                </span>
                {hasDiscount && selectedVariant.compareAt && (
                  <>
                    <span className="text-lg text-brown-warm line-through">
                      {formatPrice(selectedVariant.compareAt)}
                    </span>
                    <span className="text-sm font-semibold text-terracotta bg-terracotta/10 px-2.5 py-0.5 rounded-full">
                      Save {discountPercent}%
                    </span>
                  </>
                )}
              </div>

              {/* Variant Selector */}
              <div className="mb-6">
                <p className="text-sm font-medium text-olive-dark mb-3">
                  Select Size: <span className="font-semibold">{selectedVariant.name}</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => {
                        setSelectedVariant(v)
                        setQuantity(1)
                      }}
                      className={cn(
                        'px-5 py-3 rounded-xl border-2 font-medium text-sm transition-all',
                        selectedVariant.id === v.id
                          ? 'border-olive-dark bg-olive-dark text-cream'
                          : 'border-beige-dark text-olive-dark hover:border-olive hover:bg-olive/5'
                      )}
                    >
                      {v.name}
                      {v.weight && (
                        <span className="block text-xs opacity-70 mt-0.5">{v.weight}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity + Add to Cart */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border-2 border-beige-dark rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-olive-dark hover:bg-beige rounded-l-full transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-semibold text-olive-dark">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-olive-dark hover:bg-beige rounded-r-full transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button onClick={handleAddToCart} className="btn-primary flex-1 text-base py-3.5">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart — {formatPrice(selectedVariant.price * quantity)}
                </button>
              </div>

              {/* Key benefits */}
              <div className="flex flex-wrap gap-4 mb-8 text-sm text-brown-warm">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-olive" /> Free shipping above ₹499
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-olive" /> Fresh stock guaranteed
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-olive" /> Secure checkout
                </span>
              </div>

              {/* Nutrition Info (collapsible) */}
              {product.nutritionInfo && (
                <div className="border-t border-beige-dark pt-6 mb-6">
                  <button
                    onClick={() => setShowNutrition(!showNutrition)}
                    className="flex items-center justify-between w-full text-left"
                  >
                    <span className="font-display text-lg font-semibold text-olive-dark flex items-center gap-2">
                      <Leaf className="w-5 h-5 text-olive" />
                      Nutrition Information
                    </span>
                    {showNutrition ? (
                      <ChevronUp className="w-5 h-5 text-brown-warm" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-brown-warm" />
                    )}
                  </button>

                  {showNutrition && (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in">
                      {Object.entries({
                        Calories: product.nutritionInfo.calories ? `${product.nutritionInfo.calories} kcal` : null,
                        Protein: product.nutritionInfo.protein,
                        Fiber: product.nutritionInfo.fiber,
                        Carbs: product.nutritionInfo.carbs,
                        Fat: product.nutritionInfo.fat,
                        Iron: product.nutritionInfo.iron,
                        Calcium: product.nutritionInfo.calcium,
                      }).map(([label, value]) =>
                        value ? (
                          <div
                            key={label}
                            className="bg-beige rounded-xl p-3 text-center"
                          >
                            <p className="text-xs text-brown-warm">{label}</p>
                            <p className="font-semibold text-olive-dark text-sm mt-0.5">
                              {value}
                            </p>
                          </div>
                        ) : null
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full Description */}
      <section className="py-16 bg-beige">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-olive-dark mb-6">
              About This Millet
            </h2>
            <div
              className="rich-text"
              dangerouslySetInnerHTML={{
                __html: product.description
                  .replace(/^### (.*$)/gm, '<h3>$1</h3>')
                  .replace(/^## (.*$)/gm, '<h2>$1</h2>')
                  .replace(/^# (.*$)/gm, '<h1>$1</h1>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/^- (.*$)/gm, '<li>$1</li>')
                  .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
                  .replace(/\n\n/g, '</p><p>')
                  .replace(/\n/g, '<br/>'),
              }}
            />
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="container-wide">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-olive-dark mb-8">
              Explore More Millets
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
