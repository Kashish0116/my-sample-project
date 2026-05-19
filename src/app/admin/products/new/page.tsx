'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { Plus, Trash2, ArrowLeft } from 'lucide-react'
import { slugify } from '@/lib/utils'

export default function NewProductPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [variants, setVariants] = useState([
    { name: '500g', weight: '500g', price: '', compareAt: '', stock: '100', sku: '' },
  ])

  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    shortDesc: '',
    category: '',
    image: '',
    featured: false,
    published: true,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (name === 'name') {
      setForm({ ...form, name: value, slug: slugify(value) })
    } else if (name === 'slug') {
      setForm({ ...form, slug: slugify(value) })
    } else if (type === 'checkbox') {
      setForm({ ...form, [name]: (e.target as HTMLInputElement).checked })
    } else {
      setForm({ ...form, [name]: value })
    }
  }

  const handleVariantChange = (index: number, field: string, value: string) => {
    const newVariants = [...variants]
    ;(newVariants[index] as any)[field] = value
    setVariants(newVariants)
  }

  const addVariant = () => {
    setVariants([
      ...variants,
      { name: '', weight: '', price: '', compareAt: '', stock: '100', sku: '' },
    ])
  }

  const removeVariant = (index: number) => {
    if (variants.length <= 1) {
      toast.error('At least one variant is required')
      return
    }
    setVariants(variants.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.name || !form.slug) {
      toast.error('Product name is required')
      return
    }

    const validVariants = variants.filter((v) => v.name && v.price)
    if (validVariants.length === 0) {
      toast.error('At least one variant with name and price is required')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          variants: validVariants.map((v) => ({
            ...v,
            price: parseInt(v.price) * 100, // Convert to paise
            compareAt: v.compareAt ? parseInt(v.compareAt) * 100 : null,
            stock: parseInt(v.stock) || 0,
          })),
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to create product')
      }

      toast.success('Product created!')
      router.push('/admin/products')
    } catch (error: any) {
      toast.error(error.message || 'Failed to create product')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/products"
          className="p-2 text-brown-warm hover:text-olive-dark hover:bg-beige rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
            New Product
          </h1>
          <p className="text-brown-warm text-sm mt-1">Add a new millet product to your catalog</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-olive-dark">Basic Information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Product Name *</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g., Foxtail Millet"
                required
              />
            </div>
            <div>
              <label className="label">Slug</label>
              <input
                type="text"
                name="slug"
                value={form.slug}
                onChange={handleChange}
                className="input-field"
                placeholder="foxtail-millet"
              />
            </div>
          </div>

          <div>
            <label className="label">Short Description</label>
            <input
              type="text"
              name="shortDesc"
              value={form.shortDesc}
              onChange={handleChange}
              className="input-field"
              placeholder="Brief description for product cards"
            />
          </div>

          <div>
            <label className="label">Full Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="input-field min-h-[200px] resize-y"
              placeholder="Write the full product description. Supports Markdown-style formatting with **bold**, headings, and lists."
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
                placeholder="e.g., Foxtail, Ragi, Bajra, Jowar"
              />
            </div>
            <div>
              <label className="label">Main Image URL</label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                className="input-field"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="w-4 h-4 rounded border-beige-dark text-olive focus:ring-olive"
              />
              <span className="text-sm text-olive-dark">Featured product</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="published"
                checked={form.published}
                onChange={handleChange}
                className="w-4 h-4 rounded border-beige-dark text-olive focus:ring-olive"
              />
              <span className="text-sm text-olive-dark">Publish immediately</span>
            </label>
          </div>
        </div>

        {/* Variants */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-olive-dark">Variants (Sizes)</h2>
            <button type="button" onClick={addVariant} className="btn-ghost text-sm">
              <Plus className="w-4 h-4" /> Add Variant
            </button>
          </div>

          <div className="space-y-3">
            {variants.map((variant, index) => (
              <div
                key={index}
                className="flex flex-wrap items-end gap-3 p-4 bg-beige/50 rounded-xl"
              >
                <div className="flex-1 min-w-[120px]">
                  <label className="label text-xs">Name *</label>
                  <input
                    type="text"
                    value={variant.name}
                    onChange={(e) => handleVariantChange(index, 'name', e.target.value)}
                    className="input-field text-sm"
                    placeholder="e.g., 500g"
                    required
                  />
                </div>
                <div className="flex-1 min-w-[100px]">
                  <label className="label text-xs">Weight</label>
                  <input
                    type="text"
                    value={variant.weight}
                    onChange={(e) => handleVariantChange(index, 'weight', e.target.value)}
                    className="input-field text-sm"
                    placeholder="e.g., 500g"
                  />
                </div>
                <div className="w-24">
                  <label className="label text-xs">Price (₹) *</label>
                  <input
                    type="number"
                    value={variant.price}
                    onChange={(e) => handleVariantChange(index, 'price', e.target.value)}
                    className="input-field text-sm"
                    placeholder="199"
                    min="0"
                    required
                  />
                </div>
                <div className="w-24">
                  <label className="label text-xs">Was (₹)</label>
                  <input
                    type="number"
                    value={variant.compareAt}
                    onChange={(e) => handleVariantChange(index, 'compareAt', e.target.value)}
                    className="input-field text-sm"
                    placeholder="249"
                    min="0"
                  />
                </div>
                <div className="w-20">
                  <label className="label text-xs">Stock</label>
                  <input
                    type="number"
                    value={variant.stock}
                    onChange={(e) => handleVariantChange(index, 'stock', e.target.value)}
                    className="input-field text-sm"
                    placeholder="100"
                    min="0"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeVariant(index)}
                  className="p-2 text-brown-warm hover:text-red-500 transition-colors mb-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-4">
          <Link href="/admin/products" className="btn-ghost">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">
            {loading ? 'Creating...' : 'Create Product'}
          </button>
        </div>
      </form>
    </div>
  )
}
