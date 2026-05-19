'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { Plus, Trash2, ArrowLeft } from 'lucide-react'
import { slugify } from '@/lib/utils'

interface ProductData {
  id: string
  name: string
  slug: string
  description: string
  shortDesc: string | null
  category: string | null
  image: string | null
  featured: boolean
  published: boolean
  variants: {
    id: string
    name: string
    weight: string | null
    price: number
    compareAt: number | null
    stock: number
    sku: string | null
  }[]
}

export default function EditProductForm({ product }: { product: ProductData }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: product.name,
    slug: product.slug,
    description: product.description,
    shortDesc: product.shortDesc || '',
    category: product.category || '',
    image: product.image || '',
    featured: product.featured,
    published: product.published,
  })

  const [variants, setVariants] = useState(
    product.variants.map((v) => ({
      id: v.id,
      name: v.name,
      weight: v.weight || '',
      price: (v.price / 100).toString(),
      compareAt: v.compareAt ? (v.compareAt / 100).toString() : '',
      stock: v.stock.toString(),
      sku: v.sku || '',
    }))
  )

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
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
      { id: '', name: '', weight: '', price: '', compareAt: '', stock: '100', sku: '' },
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

    if (!form.name) {
      toast.error('Product name is required')
      return
    }

    const validVariants = variants.filter((v) => v.name && v.price)
    if (validVariants.length === 0) {
      toast.error('At least one variant is required')
      return
    }

    setLoading(true)

    try {
      const res = await fetch(`/api/products/${product.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          variants: validVariants.map((v) => ({
            name: v.name,
            weight: v.weight,
            price: parseInt(v.price) * 100,
            compareAt: v.compareAt ? parseInt(v.compareAt) * 100 : null,
            stock: parseInt(v.stock) || 0,
            sku: v.sku,
          })),
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to update product')
      }

      toast.success('Product updated!')
      router.push('/admin/products')
    } catch (error: any) {
      toast.error(error.message || 'Failed to update product')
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
            Edit Product
          </h1>
          <p className="text-brown-warm text-sm mt-1">{product.name}</p>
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
            />
          </div>

          <div>
            <label className="label">Full Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="input-field min-h-[200px] resize-y"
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
              <span className="text-sm text-olive-dark">Published</span>
            </label>
          </div>
        </div>

        {/* Variants */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-olive-dark">Variants</h2>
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
                  />
                </div>
                <div className="w-24">
                  <label className="label text-xs">Price (₹) *</label>
                  <input
                    type="number"
                    value={variant.price}
                    onChange={(e) => handleVariantChange(index, 'price', e.target.value)}
                    className="input-field text-sm"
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

        <div className="flex items-center justify-end gap-4">
          <Link href="/admin/products" className="btn-ghost">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
