'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Menu, X, Search, User, Package } from 'lucide-react'
import { useCart } from '@/store/cart-context'
import { cn } from '@/lib/utils'
import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Shop' },
  { href: '/blog', label: 'Blog' },
  { href: '/#about', label: 'Our Story' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { totalItems } = useCart()
  const { data: session } = useSession()
  const isAdmin = (session?.user as any)?.role === 'admin'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      )}
    >
      <nav className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-display text-2xl md:text-3xl font-bold text-olive-dark">
              Nonuka
            </span>
            <span className="font-display text-2xl md:text-3xl text-terracotta">Babu</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200 relative py-1',
                  pathname === link.href
                    ? 'text-terracotta'
                    : 'text-olive-dark hover:text-terracotta',
                  'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-terracotta after:transition-all after:duration-300',
                  pathname === link.href ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <Link
              href="/products"
              className="p-2 text-olive-dark hover:text-terracotta transition-colors hidden md:block"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Admin Link */}
            {isAdmin && (
              <Link
                href="/admin"
                className="p-2 text-olive-dark hover:text-terracotta transition-colors hidden md:block"
              >
                <Package className="w-5 h-5" />
              </Link>
            )}

            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 text-olive-dark hover:text-terracotta transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-olive-dark"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-cream border-t border-beige-dark animate-fade-in">
          <div className="container-wide py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block text-lg font-medium py-2 transition-colors',
                  pathname === link.href
                    ? 'text-terracotta'
                    : 'text-olive-dark hover:text-terracotta'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-beige-dark space-y-3">
              {session ? (
                <>
                  <Link
                    href={isAdmin ? '/admin' : '/orders'}
                    className="block text-lg font-medium text-olive-dark hover:text-terracotta py-2"
                  >
                    {isAdmin ? 'Admin Panel' : 'My Orders'}
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="block text-lg font-medium text-brown-warm hover:text-terracotta py-2"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/auth/login"
                  className="btn-primary w-full text-center"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
