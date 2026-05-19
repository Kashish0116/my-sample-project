import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const featured = searchParams.get('featured')

  const where: any = { published: true }

  if (category) where.category = category
  if (featured === 'true') where.featured = true

  try {
    const products = await prisma.product.findMany({
      where,
      include: {
        variants: {
          orderBy: { price: 'asc' },
        },
        nutritionInfo: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, slug, description, shortDesc, category, image, images, featured, published, variants } = body

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        shortDesc,
        category,
        image,
        images: JSON.stringify(images || (image ? [image] : [])),
        featured: featured || false,
        published: published ?? true,
        variants: {
          create: variants?.map((v: any) => ({
            name: v.name,
            weight: v.weight,
            price: v.price,
            compareAt: v.compareAt,
            stock: v.stock || 0,
            sku: v.sku,
          })) || [],
        },
      },
      include: {
        variants: true,
        nutritionInfo: true,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
