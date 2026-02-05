'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { CategoryCard } from '@/components/category-card'
import { products, categories } from '@/lib/products'
import { ChevronRight, Zap, Truck, Shield, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const featuredProducts = products.slice(0, 6)
  const bestDeals = products.filter((p) => {
    const discount = ((p.originalPrice - p.price) / p.originalPrice) * 100
    return discount > 20
  })

  const heroImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1592286927505-1def25115558?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=300&h=300&fit=crop'
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 11000) // Change every 11 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Section - Dynamic & Modern */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-primary to-blue-600 text-white">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary opacity-20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400 opacity-20 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="text-sm font-semibold">New Collection Available</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Premium Electronics at
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-300 mt-2">
                    Extraordinary Value
                  </span>
                </h1>
                <p className="text-lg text-blue-100 max-w-lg leading-relaxed">
                  Discover cutting-edge technology from trusted brands. Unbeatable prices, fast delivery, and 100% authentic products.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Shop Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/products?featured=true"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-lg font-bold transition-all duration-300"
                >
                  View Deals <ChevronRight className="w-5 h-5" />
                </Link>
              </div>


            </div>

            {/* Right Side - Hero Image */}
            <div className="hidden md:flex relative h-96 items-center justify-center">
              {/* Floating Cards Background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Main Product Image */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[400px] h-[400px] bg-gradient-to-br from-secondary/20 to-blue-400/20 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-sm shadow-2xl">
                    <img
                      src={heroImages[currentImageIndex]}
                      alt="Featured Electronics"
                      className="w-[350px] h-[350px] object-cover rounded-lg transition-opacity duration-1000"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-muted py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 text-center md:text-left">
              <Truck className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders above ₹500</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-center md:text-left">
              <Shield className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold">100% Authentic</h3>
                <p className="text-sm text-muted-foreground">From authorized sellers</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-center md:text-left">
              <Zap className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">2-5 days delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Section */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <CategoryCard key={category.name} {...category} />
            ))}
          </div>
        </div>
      </div>

      {/* New Arrivals */}
      <div className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <Link
              href="/products"
              className="text-primary font-semibold hover:text-blue-700 flex items-center gap-2 transition-colors"
            >
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(6, 10).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Link
              href="/products"
              className="text-primary font-semibold hover:text-blue-700 flex items-center gap-2 transition-colors"
            >
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Best Deals Section */}
      <div className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Best Deals Today</h2>
              <p className="text-muted-foreground mt-2">Limited time offers - Don't miss out!</p>
            </div>
            <Link
              href="/products"
              className="text-primary font-semibold hover:text-blue-700 flex items-center gap-2 transition-colors"
            >
              See All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestDeals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Brand Logos */}
      <div className="py-16 bg-gradient-to-r from-slate-50 to-blue-50 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted by Leading Brands</h2>
          </div>
          <div className="overflow-hidden relative">
            <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-blue-50 to-transparent z-10"></div>
            <div className="flex animate-scroll space-x-16 py-4">
              {[...Array(2)].map((_, setIndex) => 
                [
                  { name: 'Apple', icon: '🍎' },
                  { name: 'Samsung', icon: '📱' },
                  { name: 'LG', icon: '📺' },
                  { name: 'Sony', icon: '🎮' },
                  { name: 'Dell', icon: '💻' },
                  { name: 'Daikin', icon: '❄️' },
                  { name: 'Bosch', icon: '🔧' },
                  { name: 'Philips', icon: '💡' },
                  { name: 'Whirlpool', icon: '🌊' },
                  { name: 'Panasonic', icon: '📷' },
                  { name: 'Haier', icon: '🏠' },
                  { name: 'Godrej', icon: '🔒' },
                  { name: 'Voltas', icon: '🌡️' },
                  { name: 'Blue Star', icon: '⭐' }
                ].map((brand, index) => (
                  <div key={`${setIndex}-${index}`} className="flex items-center gap-3 text-gray-700 hover:text-primary transition-all duration-300 whitespace-nowrap flex-shrink-0 hover:scale-110 cursor-pointer">
                    <span className="text-3xl">{brand.icon}</span>
                    <span className="text-2xl font-bold">{brand.name}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
