import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'
import { ArrowRight, Star, Sprout, Wheat, Heart, Leaf } from 'lucide-react'
import { formatPrice } from '@/lib/razorpay'
import ProductCard from '@/components/products/ProductCard'

export const dynamic = 'force-dynamic'

async function getFeaturedProducts() {
  try {
    return await prisma.product.findMany({
      where: { published: true, featured: true },
      include: {
        variants: { orderBy: { price: 'asc' } },
      },
      take: 6,
    })
  } catch {
    return []
  }
}

async function getBlogPosts() {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
      include: {
        author: { select: { name: true } },
      },
    })
  } catch {
    return []
  }
}

export default async function HomePage() {
  const [products, blogPosts] = await Promise.all([
    getFeaturedProducts(),
    getBlogPosts(),
  ])

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-beige to-cream overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-olive rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-terracotta rounded-full blur-3xl" />
        </div>

        <div className="container-wide relative z-10 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-olive-dark/5 text-olive-dark text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Sprout className="w-4 h-4" />
              <span>100% Natural • Farm Fresh • Direct to You</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-olive-dark leading-[1.05] mb-6">
              India&apos;s Finest
              <br />
              <span className="text-terracotta">Traditional</span>
              <br />
              Millets
            </h1>

            <p className="text-lg md:text-xl text-brown-warm max-w-xl mb-10 leading-relaxed">
              Wholesome nutrition rooted in ancient wisdom. 
              Farm-fresh millets delivered to your doorstep — 
              naturally gluten-free, sustainably grown.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="btn-primary text-lg px-8 py-4">
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/#about" className="btn-outline text-lg px-8 py-4">
                Our Story
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 mt-12 text-sm text-brown-warm">
              <span className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-olive" /> Naturally Grown
              </span>
              <span className="flex items-center gap-1.5">
                <Wheat className="w-4 h-4 text-olive" /> Gluten Free
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-olive" /> Nutrient Rich
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-wide">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Our Millets</h2>
            <p className="section-subheading">
              Handpicked from traditional farms, each grain carries generations of wisdom
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="btn-outline text-lg px-8 py-4">
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY MILLETS (FUN FACTS) ===== */}
      <section className="py-20 md:py-28 bg-beige">
        <div className="container-wide">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Why Millets?</h2>
            <p className="section-subheading">
              Tiny grains, mighty benefits — here&apos;s why India&apos;s ancient grains are making a powerful comeback
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Star,
                title: '3x More Fiber',
                desc: 'Millets contain 3x more fiber than white rice and 2x more than whole wheat. Keeps you fuller for longer.',
                color: 'text-olive',
                bg: 'bg-olive/5',
              },
              {
                icon: Heart,
                title: 'Calcium Powerhouse',
                desc: 'Ragi (finger millet) has 344mg of calcium per 100g — the highest among all grains. Stronger bones naturally.',
                color: 'text-terracotta',
                bg: 'bg-terracotta/5',
              },
              {
                icon: Sprout,
                title: 'Naturally Gluten-Free',
                desc: 'All millets are naturally gluten-free. Safe for celiacs and anyone looking to reduce gluten intake.',
                color: 'text-olive-dark',
                bg: 'bg-olive-dark/5',
              },
              {
                icon: Leaf,
                title: 'Low Glycemic Index',
                desc: 'Millets release glucose slowly, preventing blood sugar spikes. A diabetic-friendly alternative to rice.',
                color: 'text-olive',
                bg: 'bg-olive/5',
              },
              {
                icon: Wheat,
                title: '70% Less Water',
                desc: 'Millets require 70% less water than rice and grow with minimal pesticides. Better for you and the planet.',
                color: 'text-terracotta',
                bg: 'bg-terracotta/5',
              },
              {
                icon: Star,
                title: '5,000 Year Tradition',
                desc: 'Millets have been cultivated in India for over 5,000 years. They\'re not a fad — they\'re a return to wisdom.',
                color: 'text-olive-dark',
                bg: 'bg-olive-dark/5',
              },
            ].map((fact) => (
              <div
                key={fact.title}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className={`w-12 h-12 ${fact.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <fact.icon className={`w-6 h-6 ${fact.color}`} />
                </div>
                <h3 className="font-display text-xl font-semibold text-olive-dark mb-3">
                  {fact.title}
                </h3>
                <p className="text-brown-warm leading-relaxed text-sm">{fact.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT / STORY ===== */}
      <section id="about" className="py-20 md:py-28 bg-cream">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-olive-dark/5 text-olive-dark text-sm font-medium px-4 py-2 rounded-full mb-4">
                <Heart className="w-4 h-4" />
                <span>Our Story</span>
              </div>
              <h2 className="section-heading mb-6">
                Bringing Tradition Back to Your Table
              </h2>
              <div className="space-y-4 text-brown-warm leading-relaxed">
                <p>
                  Nonuka Babu was born from a simple belief: the food our grandparents ate 
                  was better for us. Before polished rice and hybrid wheat took over our plates, 
                  millets were the foundation of Indian nutrition.
                </p>
                <p>
                  We work directly with small farmers in Karnataka, Rajasthan, and Uttarakhand 
                  who grow traditional millet varieties using time-honored methods. No chemicals. 
                  No shortcuts. Just honest farming.
                </p>
                <p>
                  Every grain we deliver is freshly milled, packed with care, and sent straight 
                  to your home. We believe in complete transparency — know exactly where your 
                  food comes from.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-6">
                <div>
                  <span className="font-display text-3xl font-bold text-terracotta">50+</span>
                  <p className="text-sm text-brown-warm mt-1">Partner Farmers</p>
                </div>
                <div>
                  <span className="font-display text-3xl font-bold text-terracotta">10+</span>
                  <p className="text-sm text-brown-warm mt-1">Millet Varieties</p>
                </div>
                <div>
                  <span className="font-display text-3xl font-bold text-terracotta">100%</span>
                  <p className="text-sm text-brown-warm mt-1">Natural & Fresh</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-beige">
                <div className="w-full h-full bg-gradient-to-br from-olive to-olive-dark flex items-center justify-center p-8">
                  <div className="text-center text-cream">
                    <span className="font-display text-6xl md:text-8xl font-bold opacity-30">NB</span>
                    <p className="font-display text-xl mt-4 opacity-70">Since 2024</p>
                  </div>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-terracotta/10 rounded-full blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== BLOG PREVIEW ===== */}
      {blogPosts.length > 0 && (
        <section className="py-20 md:py-28 bg-beige">
          <div className="container-wide">
            <div className="text-center mb-14">
              <h2 className="section-heading mb-4">From Our Blog</h2>
              <p className="section-subheading">
                Recipes, health tips, and stories from the world of millets
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="aspect-[16/9] bg-beige-dark overflow-hidden">
                    {post.coverImage ? (
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-brown-warm/30">
                        <Leaf className="w-12 h-12" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-brown-warm mb-3">
                      {post.category && (
                        <span className="badge-green">{post.category}</span>
                      )}
                      <span>{post.createdAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-olive-dark mb-2 group-hover:text-terracotta transition-colors">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-sm text-brown-warm line-clamp-2">{post.excerpt}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/blog" className="btn-outline">
                Read More Articles
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 md:py-28 bg-olive-dark">
        <div className="container-wide text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-6">
            Ready to Make the Switch?
          </h2>
          <p className="text-beige-dark text-lg max-w-xl mx-auto mb-10">
            Join thousands of happy families rediscovering the goodness of traditional Indian millets. 
            Free shipping on orders above ₹499.
          </p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-terracotta text-cream px-8 py-4 rounded-full text-lg font-semibold hover:bg-terracotta-light transition-all active:scale-[0.98]">
            Start Your Millet Journey
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
