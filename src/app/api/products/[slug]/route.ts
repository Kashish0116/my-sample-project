import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  try {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        variants: {
          orderBy: { price: 'asc' },
        },
        nutritionInfo: true,
      },
    })

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  try {
    const body = await req.json()

    // Delete existing variants if new ones provided
    if (body.variants) {
      await prisma.productVariant.deleteMany({
        where: { product: { slug } },
      })
    }

    const product = await prisma.product.update({
      where: { slug },
      data: {
        name: body.name,
        description: body.description,
        shortDesc: body.shortDesc,
        category: body.category,
        image: body.image,
        images: body.images,
        featured: body.featured,
        published: body.published,
        variants: body.variants
          ? {
              create: body.variants.map((v: any) => ({
                name: v.name,
                weight: v.weight,
                price: v.price,
                compareAt: v.compareAt,
                stock: v.stock || 0,
                sku: v.sku,
              })),
            }
          : undefined,
      },
      include: {
        variants: true,
        nutritionInfo: true,
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  try {
    await prisma.product.delete({ where: { slug } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    )
  }
}
