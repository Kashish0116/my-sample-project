export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { formatDate } from '@/lib/utils'
import { ArrowLeft, Calendar, User, FolderOpen } from 'lucide-react'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await prisma.blogPost.findUnique({ where: { slug } })

  if (!post) return { title: 'Post Not Found' }

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params

  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: {
      author: { select: { name: true } },
    },
  })

  if (!post || !post.published) notFound()

  // Simple markdown-like to HTML conversion
  const htmlContent = post.content
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')

  return (
    <>
      <article>
        {/* Hero */}
        <section className="pt-28 pb-12 bg-gradient-to-b from-beige to-cream">
          <div className="container-wide max-w-3xl">
            <Link
              href="/blog"
              className="text-sm text-brown-warm hover:text-olive-dark transition-colors mb-6 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-sm text-brown-warm mb-4">
              {post.category && (
                <span className="badge-green">{post.category}</span>
              )}
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(post.createdAt)}
              </span>
              {post.author?.name && (
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {post.author.name}
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-olive-dark leading-tight">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-brown-warm text-lg mt-4 leading-relaxed">
                {post.excerpt}
              </p>
            )}
          </div>
        </section>

        {/* Cover Image */}
        {post.coverImage && (
          <section className="bg-cream">
            <div className="container-wide max-w-4xl">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full aspect-[21/9] object-cover rounded-3xl shadow-sm"
              />
            </div>
          </section>
        )}

        {/* Content */}
        <section className="py-12 md:py-16 bg-cream">
          <div className="container-wide max-w-3xl">
            <div
              className="rich-text"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-beige-dark">
              <p className="text-sm font-medium text-olive-dark mb-3">
                Share this article
              </p>
              <div className="flex gap-3">
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' ' + process.env.NEXT_PUBLIC_APP_URL + '/blog/' + post.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-green-500/10 text-green-700 rounded-full text-sm font-medium hover:bg-green-500/20 transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title + ' ' + process.env.NEXT_PUBLIC_APP_URL + '/blog/' + post.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-500/10 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-500/20 transition-colors"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  )
}
