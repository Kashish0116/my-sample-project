'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { ArrowLeft } from 'lucide-react'

export default function NewBlogPostPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    coverImage: '',
    category: '',
    published: true,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setForm({ ...form, [name]: (e.target as HTMLInputElement).checked })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.content) {
      toast.error('Title and content are required')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to create post')
      }

      toast.success('Blog post published!')
      router.push('/admin/blog')
    } catch (error: any) {
      toast.error(error.message || 'Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/blog"
          className="p-2 text-brown-warm hover:text-olive-dark hover:bg-beige rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
            New Blog Post
          </h1>
          <p className="text-brown-warm text-sm mt-1">
            Write content that drives organic traffic and educates your customers
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          <div>
            <label className="label">Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., 5 Health Benefits of Foxtail Millet"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Category</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g., Health, Recipes, Lifestyle"
              />
            </div>
            <div>
              <label className="label">Cover Image URL</label>
              <input
                type="url"
                name="coverImage"
                value={form.coverImage}
                onChange={handleChange}
                className="input-field"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <div>
            <label className="label">Excerpt (short summary for blog cards & SEO)</label>
            <textarea
              name="excerpt"
              value={form.excerpt}
              onChange={handleChange}
              className="input-field min-h-[80px] resize-y"
              placeholder="A brief summary that appears in blog listings and Google search results..."
            />
          </div>

          <div>
            <label className="label">
              Content *
              <span className="text-xs text-brown-warm font-normal ml-2">
                Supports Markdown: **bold**, headings (##, ###), lists (- item)
              </span>
            </label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              className="input-field min-h-[400px] resize-y font-mono text-sm"
              placeholder="Write your blog post content here...
              
## Section Heading

Your paragraph text here.

### Sub-section

- List item 1
- List item 2
- List item 3

**Bold text** for emphasis."
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="published"
              checked={form.published}
              onChange={handleChange}
              className="w-4 h-4 rounded border-beige-dark text-olive focus:ring-olive"
            />
            <label className="text-sm text-olive-dark">Publish immediately</label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          <Link href="/admin/blog" className="btn-ghost">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">
            {loading ? 'Publishing...' : form.published ? 'Publish Post' : 'Save Draft'}
          </button>
        </div>
      </form>
    </div>
  )
}
