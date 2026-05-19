let razorpayInstance: any = null

export function getRazorpay() {
  if (!razorpayInstance) {
    const Razorpay = require('razorpay')
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    })
  }
  return razorpayInstance
}

export function formatPrice(paise: number): string {
  const rupees = paise / 100
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`
}

export function formatPriceShort(paise: number): string {
  const rupees = paise / 100
  if (rupees >= 1000) {
    return `₹${(rupees / 1000).toFixed(1)}k`
  }
  return `₹${rupees}`
}
