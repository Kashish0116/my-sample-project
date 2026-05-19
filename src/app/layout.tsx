import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SessionProvider from '@/components/SessionProvider'
import { CartProvider } from '@/store/cart-context'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: {
    default: 'Nonuka Babu | Premium Traditional Millets',
    template: '%s | Nonuka Babu',
  },
  description:
    'Discover the goodness of traditional Indian millets. Farm-fresh foxtail, ragi, bajra, jowar and more — delivered to your doorstep.',
  keywords: [
    'millets',
    'foxtail millet',
    'ragi',
    'bajra',
    'jowar',
    'organic millets',
    'traditional grains',
    'healthy eating',
    'gluten free',
    'Indian superfoods',
  ],
  openGraph: {
    title: 'Nonuka Babu | Premium Traditional Millets',
    description:
      'Discover the goodness of traditional Indian millets. Farm-fresh and delivered to your doorstep.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Nonuka Babu',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" defer></script>
      </head>
      <body className="min-h-screen flex flex-col">
        <SessionProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 3000,
                style: {
                  borderRadius: '12px',
                  padding: '12px 20px',
                  fontSize: '14px',
                },
                success: {
                  style: {
                    background: '#3C422E',
                    color: '#FFF8F0',
                  },
                },
                error: {
                  style: {
                    background: '#DC2626',
                    color: '#FFF8F0',
                  },
                },
              }}
            />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
