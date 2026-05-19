// Seed script for Nonuka Babu
// Run: npx tsx prisma/seed.ts
// Or:  npm run db:seed

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@sample.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@sample.com',
      role: 'admin',
    },
  })

  console.log('✅ Created admin user:', admin.email)
  console.log('   Login credentials will be set via NextAuth')

  // Create products with variants and nutrition info
  const products = [
    {
      name: 'Foxtail Millet (Kangni)',
      slug: 'foxtail-millet',
      category: 'Foxtail',
      description: `Our premium Foxtail Millet (Kangni / Italian Millet) is sourced directly from traditional farms in Karnataka. Known for its mild, nutty flavor and light texture, foxtail millet is one of the most popular millet varieties in India.

**Health Benefits:**
- Rich in complex carbohydrates for sustained energy
- High in dietary fiber (8g per 100g)
- Naturally gluten-free
- Low glycemic index — excellent for diabetics
- Packed with iron and calcium

**How to Cook:**
1. Rinse 1 cup millet thoroughly
2. Add to 2.5 cups boiling water
3. Add a pinch of salt
4. Simmer for 15-20 minutes until fluffy
5. Fluff with a fork and serve

Perfect for pilafs, salads, breakfast bowls, or as a rice substitute.`,
      shortDesc: 'Premium quality foxtail millet, rich in fiber & naturally gluten-free',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
      featured: true,
      variants: [
        { name: '500g', weight: '500g', price: 12000, compareAt: 15000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 22000, compareAt: 28000, stock: 100 },
        { name: '2.5kg', weight: '2.5kg', price: 50000, compareAt: 65000, stock: 50 },
      ],
      nutrition: { calories: 350, protein: '11g', fiber: '8g', iron: '4.5mg', calcium: '30mg', carbs: '65g', fat: '3g' },
    },
    {
      name: 'Finger Millet (Ragi)',
      slug: 'finger-millet-ragi',
      category: 'Ragi',
      description: `Our Finger Millet (Ragi / Nachni) is a powerhouse of nutrition, cultivated naturally in the hills of Karnataka. Ragi has been a staple in Indian households for centuries and is especially valued for its exceptional calcium content.

**Health Benefits:**
- Highest calcium content among all grains (344mg/100g)
- Rich in dietary fiber
- Excellent for bone health and development
- Helps manage diabetes with low glycemic index
- Natural source of iron

**How to Cook:**
1. Ragi can be ground into flour for rotis and porridge
2. For whole ragi: soak overnight, cook like rice
3. Ragi malt: mix flour with water, cook with milk and jaggery

A must-have for growing children and the elderly.`,
      shortDesc: 'The calcium king — highest calcium content among all grains',
      image: 'https://images.unsplash.com/photo-1590593162201-e67673b3bde9?w=800',
      featured: true,
      variants: [
        { name: '500g', weight: '500g', price: 11000, compareAt: 14000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 20000, compareAt: 25000, stock: 100 },
        { name: '2.5kg', weight: '2.5kg', price: 45000, compareAt: 58000, stock: 50 },
      ],
      nutrition: { calories: 336, protein: '7.3g', fiber: '11.5g', iron: '3.9mg', calcium: '344mg', carbs: '65g', fat: '1.5g' },
    },
    {
      name: 'Pearl Millet (Bajra)',
      slug: 'pearl-millet-bajra',
      category: 'Bajra',
      description: `Our Pearl Millet (Bajra) is a robust, drought-resistant grain grown in Rajasthan and Gujarat. Bajra rotis are a winter staple across North India, known for their earthy, rustic flavor.

**Health Benefits:**
- Excellent source of magnesium and iron
- High protein content (10-12g per 100g)
- Rich in B vitamins
- Supports heart health
- Alkaline-forming grain

**How to Cook:**
1. For rotis: grind into flour, knead with warm water
2. For khichdi: cook with moong dal
3. Can be popped like popcorn!

Best enjoyed as rotis (flatbreads) during winter months.`,
      shortDesc: 'North India\'s winter staple — earthy, protein-rich, and heart-friendly',
      image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800',
      featured: true,
      variants: [
        { name: '500g', weight: '500g', price: 10000, compareAt: 13000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 18000, compareAt: 24000, stock: 100 },
        { name: '2.5kg', weight: '2.5kg', price: 42000, compareAt: 55000, stock: 50 },
      ],
      nutrition: { calories: 361, protein: '11.6g', fiber: '8g', iron: '8mg', calcium: '42mg', carbs: '67g', fat: '5g' },
    },
    {
      name: 'Sorghum Millet (Jowar)',
      slug: 'sorghum-millet-jowar',
      category: 'Jowar',
      description: `Our Sorghum (Jowar) is a versatile, gluten-free grain that has been cultivated in India for thousands of years. Jowar rotis are a staple in Maharashtra and Karnataka.

**Health Benefits:**
- Rich in antioxidants (phenolic compounds)
- High in fiber — promotes digestive health
- Contains niacin, iron, and potassium
- Gluten-free and non-allergenic
- Supports weight management

**How to Cook:**
1. Jowar flour for soft rotis
2. Whole grain for pulao and upma
3. Can be used for brewing traditional beverages

A complete daily grain for the health-conscious family.`,
      shortDesc: 'The antioxidant-rich grain — perfect for daily rotis and healthy meals',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
      featured: true,
      variants: [
        { name: '500g', weight: '500g', price: 10000, compareAt: 12000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 18000, compareAt: 22000, stock: 100 },
        { name: '2.5kg', weight: '2.5kg', price: 40000, compareAt: 50000, stock: 50 },
      ],
      nutrition: { calories: 339, protein: '10.4g', fiber: '11g', iron: '4.5mg', calcium: '28mg', carbs: '64g', fat: '3.5g' },
    },
    {
      name: 'Little Millet (Kutki)',
      slug: 'little-millet',
      category: 'Little Millet',
      description: `Little Millet (Kutki / Samai) is a tiny nutrient powerhouse. It is the smallest of all millets but packs a serious nutritional punch. Traditionally consumed in South India as a rice alternative.

**Health Benefits:**
- High in B-complex vitamins
- Rich in minerals — iron, zinc, calcium
- Easy to digest — great for sensitive stomachs
- Low glycemic index
- Contains resistant starch for gut health

**How to Cook:**
1. Cook like rice — 1:2.5 ratio with water
2. Perfect for upma, pongal, and biryani
3. Makes a great breakfast porridge

The perfect rice substitute for daily meals.`,
      shortDesc: 'Tiny grain, mighty nutrition — the most digestible millet',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
      featured: false,
      variants: [
        { name: '500g', weight: '500g', price: 13000, compareAt: 16000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 24000, compareAt: 30000, stock: 100 },
      ],
      nutrition: { calories: 344, protein: '9.7g', fiber: '10g', iron: '6mg', calcium: '25mg', carbs: '66g', fat: '3.5g' },
    },
    {
      name: 'Kodo Millet (Kodra)',
      slug: 'kodo-millet',
      category: 'Kodo Millet',
      description: `Kodo Millet (Kodra / Varagu) is a robust, drought-resistant grain with a rich, nutty flavor. It has been cultivated in India since ancient times and is highly valued in traditional medicine.

**Health Benefits:**
- High in polyphenols and antioxidants
- Excellent for digestive health
- Contains inhibitors that help control blood sugar
- Rich in lecithin for brain health
- Good source of B vitamins

**How to Cook:**
1. Soak for 6-8 hours before cooking
2. Cook like rice with 1:3 water ratio
3. Ideal for pulao, biryani, and kheer

Deep, nutty flavor makes every meal special.`,
      shortDesc: 'The ancient grain with a rich, nutty flavor — rediscover tradition',
      image: 'https://images.unsplash.com/photo-1590593162201-e67673b3bde9?w=800',
      featured: false,
      variants: [
        { name: '500g', weight: '500g', price: 12000, compareAt: 15000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 22000, compareAt: 28000, stock: 100 },
      ],
      nutrition: { calories: 340, protein: '9g', fiber: '10g', iron: '3.5mg', calcium: '27mg', carbs: '65g', fat: '3g' },
    },
    {
      name: 'Barnyard Millet (Sanwa)',
      slug: 'barnyard-millet',
      category: 'Barnyard Millet',
      description: `Barnyard Millet (Sanwa / Jhangora) is a fasting grain in North India, especially during Navratri. It is the fastest-growing millet and is incredibly light and easy to digest.

**Health Benefits:**
- Lowest in calories among all millets
- High in fiber (13g per 100g)
- Rich in phosphorus and iron
- Excellent for weight management
- Light and easy to digest

**How to Cook:**
1. Used in fasting recipes (kheer, roti, upma)
2. Cooks faster than other millets
3. Perfect for breakfast porridge

The go-to grain for fasting days and light meals.`,
      shortDesc: 'The fasting grain — light, digestible, and perfect for kheer & upma',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
      featured: false,
      variants: [
        { name: '500g', weight: '500g', price: 14000, compareAt: 17000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 25000, compareAt: 32000, stock: 100 },
      ],
      nutrition: { calories: 310, protein: '8g', fiber: '13g', iron: '5mg', calcium: '20mg', carbs: '60g', fat: '2g' },
    },
    {
      name: 'Mixed Millet Combo — Variety Pack',
      slug: 'mixed-millet-combo',
      category: 'Combo',
      description: `Our Mixed Millet Variety Pack includes 5 different millets in convenient 500g packs — perfect for exploring the world of millets!

**Includes:**
- Foxtail Millet (500g)
- Finger Millet / Ragi (500g)
- Pearl Millet / Bajra (500g)
- Sorghum / Jowar (500g)
- Little Millet (500g)

**Why This Combo?**
- Try before you buy in bulk
- Discover your favorites
- Perfect gift for health-conscious friends
- Complete nutrition for the whole family

Plus free recipe booklet with 10 millet recipes!`,
      shortDesc: '5 millets, 1 box — explore the world of millets with our curated variety pack',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
      featured: true,
      variants: [
        { name: 'Sampler (5 × 500g)', weight: '2.5kg total', price: 55000, compareAt: 70000, stock: 50 },
        { name: 'Family (5 × 1kg)', weight: '5kg total', price: 95000, compareAt: 125000, stock: 30 },
      ],
      nutrition: { calories: 340, protein: '9g', fiber: '10g', iron: '5mg', calcium: '80mg', carbs: '65g', fat: '3g' },
    },
    {
      name: 'Ragi (Finger Millet) Flour',
      slug: 'ragi-flour',
      category: 'Ragi',
      description: `Our stone-ground Ragi (Finger Millet) Flour is freshly milled from premium ragi grains. Perfect for rotis, dosas, cakes, and cookies.

**Why Our Flour?**
- Stone-ground to preserve nutrients
- No additives or preservatives
- Freshly milled in small batches
- Fine texture for smooth dough

**Health Benefits:**
- Same nutrition as whole ragi
- Convenient for daily cooking
- Longer shelf life when stored in airtight container

**Recipes to Try:**
- Ragi Roti / Ragi Mudde
- Ragi Dosa
- Ragi Malt / Porridge
- Ragi Cookies
- Ragi Cake`,
      shortDesc: 'Stone-ground ragi flour — freshly milled, no additives',
      image: 'https://images.unsplash.com/photo-1590593162201-e67673b3bde9?w=800',
      featured: false,
      variants: [
        { name: '500g', weight: '500g', price: 13000, compareAt: 16000, stock: 100 },
        { name: '1kg', weight: '1kg', price: 24000, compareAt: 30000, stock: 100 },
      ],
      nutrition: { calories: 336, protein: '7.3g', fiber: '11.5g', iron: '3.9mg', calcium: '344mg', carbs: '65g', fat: '1.5g' },
    },
    {
      name: 'Organic Gift Box — Millets for Wellness',
      slug: 'millet-gift-box',
      category: 'Gift Box',
      description: `The perfect wellness gift for health-conscious friends and family. Beautifully packaged in sustainable, handcrafted packaging.

**Includes:**
- Foxtail Millet (500g)
- Ragi Flour (500g)
- Mixed Millet Cookies (200g)
- Handpicked Jaggery (250g)
- Recipe booklet with 15 millet recipes
- Handwritten gift card

**Perfect For:**
- Diwali gifts
- Housewarming
- Corporate gifting
- Health-conscious parents
- Friends on a fitness journey

Premium packaging with eco-friendly materials.`,
      shortDesc: 'The perfect wellness gift — beautifully packaged premium millets & treats',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
      featured: true,
      variants: [
        { name: 'Standard Box', weight: '~1.45kg', price: 89900, compareAt: 110000, stock: 30 },
        { name: 'Premium Box', weight: '~2.5kg', price: 149900, compareAt: 180000, stock: 20 },
      ],
      nutrition: { calories: 340, protein: '8g', fiber: '10g', iron: '4mg', calcium: '120mg', carbs: '64g', fat: '3g' },
    },
  ]

  for (const productData of products) {
    const { variants, nutrition, ...data } = productData

    const product = await prisma.product.upsert({
      where: { slug: data.slug },
      update: {
        name: data.name,
        description: data.description,
        shortDesc: data.shortDesc,
        category: data.category,
        image: data.image,
        featured: data.featured,
        published: true,
      },
      create: {
        ...data,
        images: JSON.stringify([data.image]),
        published: true,
      },
    })

    // Delete existing variants and recreate
    await prisma.productVariant.deleteMany({
      where: { productId: product.id },
    })
    await prisma.productVariant.createMany({
      data: variants.map((v) => ({
        productId: product.id,
        ...v,
      })),
    })

    // Create/update nutrition info
    if (nutrition) {
      await prisma.nutritionInfo.deleteMany({
        where: { productId: product.id },
      })
      await prisma.nutritionInfo.create({
        data: {
          productId: product.id,
          ...nutrition,
        },
      })
    }

    console.log(`✅ Created product: ${data.name}`)
  }

  // Create a sample blog post
  const blogPost = await prisma.blogPost.upsert({
    where: { slug: 'why-switch-to-millets' },
    update: {
      title: 'Why Switch to Millets? A Complete Guide to India\'s Ancient Grains',
      content: `## Why Millets?

Millets are a group of small-seeded grasses that have been cultivated in India for over 5,000 years. They are the original superfoods — consumed by our ancestors long before quinoa and kale became trendy.

### The Problem with Modern Grains

Modern wheat and rice are hybridized, polished, and stripped of their nutritional value. They spike blood sugar, contribute to inflammation, and lack the fiber our bodies need.

### How Millets Help

**1. Blood Sugar Control**
Millets have a low glycemic index (GI). They release glucose slowly into the bloodstream, making them excellent for diabetics and anyone wanting stable energy levels.

**2. Rich in Fiber**
Most millets contain 8-13g of fiber per 100g — nearly 3x more than white rice and 2x more than whole wheat.

**3. Naturally Gluten-Free**
All millets are naturally gluten-free, making them safe for people with celiac disease or gluten sensitivity.

**4. Mineral Powerhouse**
Finger millet (ragi) contains 344mg of calcium per 100g — more than any other grain. Millets are also rich in iron, magnesium, phosphorus, and zinc.

**5. Sustainable Farming**
Millets require 70% less water than rice and can grow in poor soil conditions with minimal pesticides. Choosing millets is choosing the planet.

### How to Start

- Replace 25% of your rice with foxtail or little millet
- Try ragi rotis instead of wheat rotis twice a week
- Start your day with a millet porridge
- Keep bajra for winter, ragi for calcium, jowar for daily use

### The Bottom Line

Millets aren't a fad — they're a return to traditional wisdom. They're better for your body, better for the planet, and tastier than you'd expect.

Start your millet journey today with Nonuka Babu.`,
      excerpt: 'Discover why India\'s ancient grains are making a powerful comeback and why you should make the switch today.',
      coverImage: 'https://images.unsplash.com/photo-1590593162201-e67673b3bde9?w=1200',
      category: 'Health',
      published: true,
      authorId: admin.id,
    },
    create: {
      title: 'Why Switch to Millets? A Complete Guide to India\'s Ancient Grains',
      slug: 'why-switch-to-millets',
      content: `## Why Millets?

Millets are a group of small-seeded grasses that have been cultivated in India for over 5,000 years. They are the original superfoods — consumed by our ancestors long before quinoa and kale became trendy.

### The Problem with Modern Grains

Modern wheat and rice are hybridized, polished, and stripped of their nutritional value. They spike blood sugar, contribute to inflammation, and lack the fiber our bodies need.

### How Millets Help

**1. Blood Sugar Control**
Millets have a low glycemic index (GI). They release glucose slowly into the bloodstream, making them excellent for diabetics and anyone wanting stable energy levels.

**2. Rich in Fiber**
Most millets contain 8-13g of fiber per 100g — nearly 3x more than white rice and 2x more than whole wheat.

**3. Naturally Gluten-Free**
All millets are naturally gluten-free, making them safe for people with celiac disease or gluten sensitivity.

**4. Mineral Powerhouse**
Finger millet (ragi) contains 344mg of calcium per 100g — more than any other grain. Millets are also rich in iron, magnesium, phosphorus, and zinc.

**5. Sustainable Farming**
Millets require 70% less water than rice and can grow in poor soil conditions with minimal pesticides. Choosing millets is choosing the planet.

### How to Start

- Replace 25% of your rice with foxtail or little millet
- Try ragi rotis instead of wheat rotis twice a week
- Start your day with a millet porridge
- Keep bajra for winter, ragi for calcium, jowar for daily use

### The Bottom Line

Millets aren't a fad — they're a return to traditional wisdom. They're better for your body, better for the planet, and tastier than you'd expect.

Start your millet journey today with Nonuka Babu.`,
      excerpt: 'Discover why India\'s ancient grains are making a powerful comeback and why you should make the switch today.',
      coverImage: 'https://images.unsplash.com/photo-1590593162201-e67673b3bde9?w=1200',
      category: 'Health',
      published: true,
      authorId: admin.id,
    },
  })

  console.log('✅ Created sample blog post:', blogPost.title)
  console.log('')
  console.log('🎉 Seed complete! Your database is ready.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
