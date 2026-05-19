export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import EditBlogPostForm from './EditBlogPostForm'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function EditBlogPostPage({ params }: PageProps) {
  const { id } = await params

  const post = await prisma.blogPost.findUnique({ where: { id } })

  if (!post) notFound()

  return <EditBlogPostForm post={post} />
}
