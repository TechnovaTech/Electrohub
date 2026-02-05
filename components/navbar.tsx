'use client'

import React from "react"

import Link from 'next/link'
import { useState } from 'react'
import { Heart, ShoppingCart, LogIn, Menu, X, ChevronDown, Search, User } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/CartContext'
import { useUser } from '@/lib/UserContext'

export function Navbar() {
  const router = useRouter()
  const { cartCount, wishlistCount } = useCart()
  const { user, logout } = useUser()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  const suggestionsList = ['TV', 'Refrigerator', 'Air Conditioner', 'Mobile Phone', 'Laptop', 'Washing Machine', 'Microwave', 'Blender']

  const categories = [
    { name: 'TV', href: '/products?category=TV' },
    { name: 'Fridge', href: '/products?category=Fridge' },
    { name: 'AC', href: '/products?category=AC' },
    { name: 'Mobile', href: '/products?category=Mobile' },
    { name: 'Laptop', href: '/products?category=Laptop' },
    { name: 'Kitchen Appliances', href: '/products?category=Kitchen Appliances' },
  ]

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    
    if (query.trim()) {
      const filtered = suggestionsList.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      )
      setSearchSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setSearchSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    router.push(`/products?search=${encodeURIComponent(suggestion)}`)
    setSearchQuery('')
    setShowSuggestions(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary text-white rounded-lg p-2 font-bold">EM</div>
            <span className="text-xl font-bold text-primary hidden sm:inline">ElectroHub</span>
          </Link>

          {/* Shop Categories Dropdown */}
          <div className="hidden lg:block relative">
            <button
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
            >
              Shop
              <ChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {categoriesOpen && (
              <div className="absolute top-full left-0 mt-0.5 bg-white border border-border rounded-lg shadow-lg w-56 py-2 z-50">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    className="flex items-center px-4 py-2.5 hover:bg-muted text-sm transition-colors"
                    onClick={() => setCategoriesOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex mx-4">
            <div className="relative w-80">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => searchQuery && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search TV, fridge, AC, mobile..."
                  className="w-full px-4 py-2.5 pl-10 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                />
                <button
                  type="submit"
                  className="absolute left-3 top-2.5 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>

                {/* Search Suggestions Dropdown */}
                {showSuggestions && searchSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-lg shadow-lg z-50">
                    {searchSuggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full text-left px-4 py-2.5 hover:bg-muted flex items-center gap-2 transition-colors text-sm"
                      >
                        <Search className="w-4 h-4 text-muted-foreground" />
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/wishlist"
              className="flex items-center gap-1.5 hover:text-primary transition-colors relative"
            >
              <Heart className="w-5 h-5" />
              <span className="text-sm">Wishlist</span>
              <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlistCount}
              </span>
            </Link>
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="text-sm">Cart</span>
              <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium">{user.name}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 bg-white border border-border rounded-lg shadow-lg w-48 py-2 z-50">
                    <Link
                      href="/dashboard"
                      className="flex items-center px-4 py-2 hover:bg-muted text-sm transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4 mr-2" />
                      My Account
                    </Link>
                    <Link
                      href="/orders"
                      className="flex items-center px-4 py-2 hover:bg-muted text-sm transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      My Orders
                    </Link>
                    <button
                      onClick={() => {
                        logout()
                        setUserMenuOpen(false)
                        router.push('/')
                      }}
                      className="w-full flex items-center px-4 py-2 hover:bg-muted text-sm transition-colors text-left"
                    >
                      <LogIn className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <LogIn className="w-5 h-5" />
                <span className="text-sm">Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full px-3 pl-9 py-2.5 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
            />
            <button
              type="submit"
              className="absolute left-2.5 top-2.5 text-muted-foreground"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-border p-4 space-y-3">
          <div className="border-b border-border pb-3">
            <h3 className="text-sm font-semibold text-foreground mb-2">Shop by Category</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/wishlist"
            className="flex items-center gap-2 py-2 hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Heart className="w-5 h-5" />
            Wishlist
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2 py-2 hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <LogIn className="w-5 h-5" />
            Login
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-2 py-2 hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <ShoppingCart className="w-5 h-5" />
            Cart
          </Link>
        </div>
      )}
    </nav>
  )
}
