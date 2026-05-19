'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/store/cart-context'
import { formatPrice } from '@/lib/razorpay'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    shippingCost,
    total,
    totalItems,
  } = useCart()

  if (items.length === 0) {
    return (
      <div className="pt-28 pb-20 min-h-[60vh] flex flex-col items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-beige-dark mx-auto mb-6" />
          <h1 className="font-display text-3xl font-bold text-olive-dark mb-3">
            Your cart is empty
          </h1>
          <p className="text-brown-warm mb-8">
            Looks like you haven&apos;t added any millets yet.
          </p>
          <Link href="/products" className="btn-primary text-lg px-8">
            Start Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <section className="pt-24 pb-8 bg-cream">
        <div className="container-wide">
          <Link
            href="/products"
            className="text-sm text-brown-warm hover:text-olive-dark transition-colors mb-4 inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-olive-dark mt-4">
            Your Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
          </h1>
        </div>
      </section>

      <section className="pb-20 bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 flex gap-5 shadow-sm"
                >
                  {/* Image */}
                  <div className="w-24 h-24 rounded-xl bg-beige overflow-hidden shrink-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-brown-warm/30">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.productSlug}`}
                      className="font-display text-lg font-semibold text-olive-dark hover:text-terracotta transition-colors"
                    >
                      {item.productName}
                    </Link>
                    <p className="text-sm text-brown-warm mt-0.5">
                      {item.variantName}
                    </p>
                    <p className="font-semibold text-olive-dark mt-2">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-brown-warm hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center border border-beige-dark rounded-lg">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1.5 text-olive-dark hover:bg-beige rounded-l-lg transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-olive-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1.5 text-olive-dark hover:bg-beige rounded-r-lg transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-28">
                <h2 className="font-display text-xl font-bold text-olive-dark mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between text-brown-warm">
                    <span>Subtotal</span>
                    <span className="font-medium text-olive-dark">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-brown-warm">
                    <span>Shipping</span>
                    <span
                      className={cn(
                        'font-medium',
                        shippingCost === 0 ? 'text-olive' : 'text-olive-dark'
                      )}
                    >
                      {shippingCost === 0
                        ? 'FREE'
                        : formatPrice(shippingCost)}
                    </span>
                  </div>
                  {subtotal < 49900 && subtotal > 0 && (
                    <p className="text-xs text-terracotta">
                      Add {formatPrice(49900 - subtotal)} more for free shipping!
                    </p>
                  )}
                  <div className="border-t border-beige-dark pt-3 flex justify-between">
                    <span className="font-semibold text-olive-dark">Total</span>
                    <span className="font-bold text-lg text-olive-dark">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="btn-primary w-full text-center text-base py-3.5"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <div className="mt-4 text-xs text-center text-brown-warm">
                  <p>Secure checkout via Razorpay • COD available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
