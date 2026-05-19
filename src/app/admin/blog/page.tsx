import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { Plus, FileText, Edit, Eye } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { name: true } },
    },
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
            Blog Posts
          </h1>
          <p className="text-brown-warm text-sm mt-1">
            Manage your blog content ({posts.length} posts)
          </p>
        </div>
        <Link href="/admin/blog/new" className="btn-primary text-sm py-2.5 px-5">
          <Plus className="w-4 h-4" />
          New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
          <FileText className="w-12 h-12 text-beige-dark mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-olive-dark mb-2">No posts yet</h2>
          <p className="text-brown-warm mb-6">
            Blog posts help drive organic traffic from Google. Start writing!
          </p>
          <Link href="/admin/blog/new" className="btn-primary">
            <Plus className="w-4 h-4" />
            Write Your First Post
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4"
            >
              {post.coverImage ? (
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-beige">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-xl bg-beige flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-brown-warm/30" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display text-lg font-semibold text-olive-dark truncate">
                    {post.title}
                  </h3>
                  {!post.published && (
                    <span className="badge bg-beige-dark text-brown-warm text-xs">Draft</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-brown-warm">
                  <span>{formatDate(post.createdAt)}</span>
                  {post.category && <span>{post.category}</span>}
                  {post.author?.name && <span>by {post.author.name}</span>}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="p-2 text-brown-warm hover:text-olive-dark hover:bg-beige rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </Link>
                <Link
                  href={`/admin/blog/${post.id}/edit`}
                  className="p-2 text-brown-warm hover:text-olive-dark hover:bg-beige rounded-lg transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
