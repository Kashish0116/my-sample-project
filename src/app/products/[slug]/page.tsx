import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import ProductDetailClient from './ProductDetailClient'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await prisma.product.findUnique({ where: { slug } })

  if (!product) return { title: 'Product Not Found' }

  return {
    title: product.name,
    description: product.shortDesc || `${product.name} — premium quality traditional millet from Nonuka Babu.`,
    openGraph: {
      title: product.name,
      description: product.shortDesc || undefined,
      images: product.image ? [{ url: product.image }] : [],
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      variants: { orderBy: { price: 'asc' } },
      nutritionInfo: true,
    },
  })

  if (!product) notFound()

  // Get related products
  const relatedProducts = await prisma.product.findMany({
    where: {
      published: true,
      category: product.category,
      id: { not: product.id },
    },
    include: {
      variants: { orderBy: { price: 'asc' } },
    },
    take: 4,
  })

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />
}
