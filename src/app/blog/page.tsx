export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Leaf } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Millet recipes, health tips, and stories from the world of traditional Indian grains.',
}

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { name: true } },
    },
  })

  const categories = [...new Set(posts.filter(p => p.category).map(p => p.category))]

  return (
    <>
      <section className="pt-28 pb-12 bg-gradient-to-b from-beige to-cream">
        <div className="container-wide">
          <Link
            href="/"
            className="text-sm text-brown-warm hover:text-olive-dark transition-colors mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="font-display text-4xl md:text-5xl text-olive-dark font-bold mb-4">
            The Millet Journal
          </h1>
          <p className="text-brown-warm text-lg max-w-2xl">
            Recipes, health insights, farmer stories, and everything you need to know about bringing millets into your daily life.
          </p>
        </div>
      </section>

      <section className="py-12 bg-cream min-h-screen">
        <div className="container-wide">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <Leaf className="w-12 h-12 text-beige-dark mx-auto mb-4" />
              <p className="text-brown-warm">No articles yet. Check back soon!</p>
            </div>
          ) : (
            <>
              {categories.length > 0 && (
                <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
                  <Link
                    href="/blog"
                    className="px-4 py-2 rounded-full text-sm font-medium bg-olive-dark text-cream whitespace-nowrap"
                  >
                    All Posts
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat}
                      href={`/blog?category=${cat}`}
                      className="px-4 py-2 rounded-full text-sm font-medium bg-beige text-brown-warm hover:bg-beige-dark whitespace-nowrap transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    {post.coverImage ? (
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/9] bg-beige flex items-center justify-center">
                        <Leaf className="w-10 h-10 text-brown-warm/20" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-brown-warm mb-3">
                        {post.category && <span className="badge-green">{post.category}</span>}
                        <span>
                          {post.createdAt.toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <h2 className="font-display text-lg font-semibold text-olive-dark mb-2 group-hover:text-terracotta transition-colors">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-sm text-brown-warm line-clamp-2">{post.excerpt}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
