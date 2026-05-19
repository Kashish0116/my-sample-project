import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateOrderNumber } from '@/lib/utils'
import { auth } from '@/lib/auth'

export async function GET(req: Request) {
  const session = await auth()
  const isAdmin = (session?.user as any)?.role === 'admin'

  try {
    const orders = await prisma.order.findMany({
      where: isAdmin ? {} : { userId: session?.user?.id },
      include: {
        items: true,
      },
      orderBy: { createdAt: 'desc' },
      take: isAdmin ? 100 : 20,
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      items,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      paymentMethod, // "razorpay" | "cod"
      razorpayOrderId,
      razorpayPaymentId,
    } = body

    if (!items?.length || !customerName || !customerEmail || !customerPhone || !shippingAddress) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Calculate totals
    const subtotal = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)
    const shippingCost = subtotal >= 49900 ? 0 : 4000 // Free shipping above ₹499
    const total = subtotal + shippingCost

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'PENDING' : 'PAID',
        orderStatus: 'PENDING',
        subtotal,
        shippingCost,
        total,
        razorpayOrderId,
        razorpayPaymentId,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            variantId: item.variantId,
            productName: item.productName,
            variantName: item.variantName,
            quantity: item.quantity,
            price: item.price,
            total: item.price * item.quantity,
          })),
        },
      },
      include: { items: true },
    })

    // Update stock levels
    for (const item of items) {
      await prisma.productVariant.update({
        where: { id: item.variantId },
        data: { stock: { decrement: item.quantity } },
      })
    }

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
