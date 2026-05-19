# 🌾 Nonuka Babu — Premium Millet E-Commerce

A fully custom, hyper-branded D2C e-commerce store for selling traditional Indian millets. Built with Next.js 15, Prisma + Neon PostgreSQL, Razorpay, and NextAuth.

## 🚀 Quick Start (for your developer friend)

### Prerequisites

- Node.js 18+ installed
- A GitHub account
- A Neon account (free at [neon.tech](https://neon.tech))
- A Razorpay merchant account (free at [razorpay.com](https://razorpay.com))

### 1. Clone & Install

```bash
cd /path/to/project
npm install
```

### 2. Set Up Environment Variables

Copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

### 3. Database Setup (Neon)

1. Go to [console.neon.tech](https://console.neon.tech)
2. Create a new project (PostgreSQL 16)
3. Copy the connection string (looks like: `postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/sample?sslmode=require`)
4. Paste it as `DATABASE_URL` in `.env.local`

Push the schema:

```bash
npx prisma db push
```

### 4. Seed the Database

This populates the store with sample products (10 millets), nutrition info, and a blog post:

```bash
npm run db:seed
```

### 5. Set Up Razorpay

1. Go to [dashboard.razorpay.com](https://dashboard.razorpay.com)
2. Navigate to Settings → API Keys
3. Generate a new key pair
4. Add to `.env.local`:
   - `RAZORPAY_KEY_ID=rzp_live_...`
   - `RAZORPAY_KEY_SECRET=...`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_...` (same as key id)

### 6. Set Up Admin Account

Run the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000/admin/setup` and create your admin account (email + password).

### 7. Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Repository
3. Add all environment variables from `.env.local`
4. Deploy! (It just works.)
5. Set your custom domain in Vercel → Project → Domains

### 8. Generate Auth Secret

```bash
openssl rand -base64 32
```

Add the result as `AUTH_SECRET` in Vercel environment variables.

## 🏗️ Project Architecture

```
sample/
├── prisma/
│   ├── schema.prisma    # Database schema (products, orders, users, blog)
│   └── seed.ts          # Sample data seeder
├── src/
│   ├── app/
│   │   ├── page.tsx           # Homepage (Graza-inspired)
│   │   ├── products/          # Product catalog
│   │   ├── products/[slug]/   # Product detail
│   │   ├── cart/              # Shopping cart
│   │   ├── checkout/          # Checkout (Razorpay + COD)
│   │   ├── blog/              # Blog / Content marketing
│   │   ├── orders/[id]/       # Order confirmation
│   │   ├── auth/              # Login / Register
│   │   ├── admin/             # Full admin panel
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── layout/            # Header, Footer
│   │   ├── products/          # ProductCard
│   │   └── cart/              # Cart context
│   ├── store/
│   │   └── cart-context.tsx   # Cart state management
│   └── lib/
│       ├── auth.ts            # NextAuth configuration
│       ├── prisma.ts          # Database client
│       ├── razorpay.ts        # Payment gateway
│       └── utils.ts           # Helpers
└── README.md
```

## 📊 Cost Breakdown (Monthly)

| Item | Cost |
|------|------|
| **Vercel** (free tier) | ₹0 |
| **Neon PostgreSQL** (free tier, 0.5GB) | ₹0 |
| **Razorpay** (2% per transaction) | ₹0 base |
| **Domain** (.in or .com) | ~₹67/month |
| **Total** | **~₹67/month** |

## 🎨 Design System

Inspired by [Graza.co](https://www.graza.co/) — bold typography, earthy tones, premium D2C feel.

- **Colors:** Olive greens, terracotta, warm creams, sage
- **Fonts:** Playfair Display (headings), Inter (body)
- **Vibe:** Modern health meets Indian tradition

## 🔧 Day-to-Day Operations

As the store owner, you manage everything through the **admin panel** at `/admin`:

### Products
- Add/edit products with multiple size variants
- Set prices, stock, images, descriptions
- Mark products as featured or unpublish

### Orders
- View all orders with customer details
- Update order status: PENDING → CONFIRMED → SHIPPED → DELIVERED
- Track payment status

### Blog
- Write and publish blog posts (Markdown-style formatting)
- Add categories and cover images
- Blog posts drive free organic traffic from Google

## 🚚 Shipping Notes

- For now, orders appear in your admin dashboard with the customer's address
- You manually arrange shipping (direct courier partnership)
- A Shiprocket/Delhivery API integration can be added in Phase 2

## 🔮 Roadmap

### Phase 2 (After Launch)
- [ ] WhatsApp order notifications
- [ ] Social media feed integration
- [ ] Shiprocket API for automated shipping labels
- [ ] Email receipts and order updates
- [ ] Discount/coupon system

### Phase 3 (Growth)
- [ ] Customer accounts (order history, saved addresses)
- [ ] Product reviews and ratings
- [ ] Subscription boxes
- [ ] Advanced analytics dashboard
- [ ] Bulk order CSV export

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router) |
| Styling | Tailwind CSS |
| Database | PostgreSQL via Neon |
| ORM | Prisma |
| Auth | NextAuth v5 |
| Payments | Razorpay + Cash on Delivery |
| Hosting | Vercel |
| Icons | Lucide React |

## 🤝 Need Help?

Your developer friend can:
- Help with the initial deployment (30 min)
- Troubleshoot any build/deployment issues
- Add custom features you need

---

Built with ❤️ for Nonuka Babu
