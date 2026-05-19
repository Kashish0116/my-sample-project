'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/store/cart-context'
import { formatPrice } from '@/lib/razorpay'
import { ArrowLeft, CreditCard, Wallet, Truck, Check, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, shippingCost, total, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay')

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validateForm = () => {
    const required = ['name', 'email', 'phone', 'line1', 'city', 'state', 'pincode']
    for (const field of required) {
      if (!form[field as keyof typeof form].trim()) {
        toast.error('Please fill in all required fields')
        return false
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error('Please enter a valid email address')
      return false
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      toast.error('Please enter a valid 10-digit Indian phone number')
      return false
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      toast.error('Please enter a valid 6-digit pincode')
      return false
    }
    return true
  }

  const createOrder = async (razorpayOrderId?: string, razorpayPaymentId?: string) => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          productName: item.productName,
          variantName: item.variantName,
          price: item.price,
          quantity: item.quantity,
        })),
        customerName: form.name,
        customerEmail: form.email,
        customerPhone: form.phone,
        shippingAddress: {
          line1: form.line1,
          line2: form.line2,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          country: 'India',
        },
        paymentMethod,
        razorpayOrderId,
        razorpayPaymentId,
      }),
    })

    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.error || 'Failed to create order')
    }

    return res.json()
  }

  const handleRazorpayPayment = async () => {
    if (!validateForm()) return
    setLoading(true)

    try {
      // Create Razorpay order on server
      const orderRes = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total }),
      })

      if (!orderRes.ok) {
        const error = await orderRes.json()
        throw new Error(error.error || 'Failed to initiate payment')
      }

      const order = await orderRes.json()

      // Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Nonuka Babu',
        description: `Order of ${items.length} item(s)`,
        image: '/logo.png',
        order_id: order.id,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: '#5A6B46',
        },
        handler: async function (response: any) {
          // Verify payment
          const verifyRes = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          })

          const verification = await verifyRes.json()

          if (verification.verified) {
            // Create order in database
            const order = await createOrder(
              response.razorpay_order_id,
              response.razorpay_payment_id
            )
            clearCart()
            toast.success('Payment successful! 🎉')
            router.push(`/orders/${order.id}`)
          } else {
            toast.error('Payment verification failed. Please contact support.')
          }
          setLoading(false)
        },
        modal: {
          ondismiss: function () {
            setLoading(false)
            toast.error('Payment cancelled')
          },
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong')
      setLoading(false)
    }
  }

  const handleCOD = async () => {
    if (!validateForm()) return
    setLoading(true)

    try {
      const order = await createOrder()
      clearCart()
      toast.success('Order placed successfully! 🎉')
      router.push(`/orders/${order.id}`)
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = () => {
    if (paymentMethod === 'razorpay') {
      handleRazorpayPayment()
    } else {
      handleCOD()
    }
  }

  if (items.length === 0) {
    return (
      <div className="pt-28 pb-20 min-h-[60vh] flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold text-olive-dark mb-3">
            Nothing to checkout
          </h1>
          <p className="text-brown-warm mb-8">Add some products to your cart first.</p>
          <Link href="/products" className="btn-primary">
            Shop Now
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <section className="pt-24 pb-4 bg-cream">
        <div className="container-wide">
          <Link
            href="/cart"
            className="text-sm text-brown-warm hover:text-olive-dark transition-colors mb-4 inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </Link>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-olive-dark mt-2">
            Checkout
          </h1>
        </div>
      </section>

      <section className="pb-20 bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              {/* Shipping Details */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h2 className="font-display text-xl font-bold text-olive-dark mb-5 flex items-center gap-2">
                  <Truck className="w-5 h-5 text-olive" />
                  Shipping Details
                </h2>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="label">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      required
                    />
                  </div>

                  <div>
                    <label className="label">Address Line 1 *</label>
                    <input
                      type="text"
                      name="line1"
                      value={form.line1}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="House number, street, area"
                      required
                    />
                  </div>

                  <div>
                    <label className="label">Address Line 2</label>
                    <input
                      type="text"
                      name="line2"
                      value={form.line2}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Landmark, nearby location"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="label">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="City"
                        required
                      />
                    </div>
                    <div>
                      <label className="label">State *</label>
                      <input
                        type="text"
                        name="state"
                        value={form.state}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="State"
                        required
                      />
                    </div>
                    <div>
                      <label className="label">Pincode *</label>
                      <input
                        type="text"
                        name="pincode"
                        value={form.pincode}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="6-digit pincode"
                        maxLength={6}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-xl font-bold text-olive-dark mb-5 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-olive" />
                  Payment Method
                </h2>

                <div className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod('razorpay')}
                    className={cn(
                      'w-full p-4 rounded-xl border-2 text-left transition-all',
                      paymentMethod === 'razorpay'
                        ? 'border-olive bg-olive/5'
                        : 'border-beige-dark hover:border-olive/30'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                          paymentMethod === 'razorpay'
                            ? 'border-olive'
                            : 'border-beige-dark'
                        )}
                      >
                        {paymentMethod === 'razorpay' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-olive" />
                        )}
                      </div>
                      <CreditCard className="w-5 h-5 text-olive-dark" />
                      <div>
                        <p className="font-medium text-olive-dark">Pay Online</p>
                        <p className="text-xs text-brown-warm mt-0.5">
                          Credit/Debit Card • UPI • Net Banking • Wallet
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('cod')}
                    className={cn(
                      'w-full p-4 rounded-xl border-2 text-left transition-all',
                      paymentMethod === 'cod'
                        ? 'border-olive bg-olive/5'
                        : 'border-beige-dark hover:border-olive/30'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                          paymentMethod === 'cod'
                            ? 'border-olive'
                            : 'border-beige-dark'
                        )}
                      >
                        {paymentMethod === 'cod' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-olive" />
                        )}
                      </div>
                      <Wallet className="w-5 h-5 text-olive-dark" />
                      <div>
                        <p className="font-medium text-olive-dark">Cash on Delivery</p>
                        <p className="text-xs text-brown-warm mt-0.5">
                          Pay when you receive your order
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-28">
                <h2 className="font-display text-xl font-bold text-olive-dark mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-14 h-14 rounded-lg bg-beige overflow-hidden shrink-0">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-olive-dark truncate">
                          {item.productName}
                        </p>
                        <p className="text-xs text-brown-warm">
                          {item.variantName} × {item.quantity}
                        </p>
                        <p className="text-sm font-semibold text-olive-dark mt-0.5">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-sm border-t border-beige-dark pt-4">
                  <div className="flex justify-between text-brown-warm">
                    <span>Subtotal</span>
                    <span className="font-medium text-olive-dark">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-brown-warm">
                    <span>Shipping</span>
                    <span className={cn('font-medium', shippingCost === 0 ? 'text-olive' : 'text-olive-dark')}>
                      {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-olive-dark text-base border-t border-beige-dark pt-2 mt-2">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn-primary w-full text-center text-base py-3.5 mt-6 disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing...
                    </span>
                  ) : paymentMethod === 'razorpay' ? (
                    `Pay ${formatPrice(total)}`
                  ) : (
                    'Place Order (COD)'
                  )}
                </button>

                <div className="mt-4 flex items-center gap-2 text-xs text-brown-warm justify-center">
                  <Check className="w-3.5 h-3.5 text-olive" />
                  Secure checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
