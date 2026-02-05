'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { FilterSidebar } from '@/components/filter-sidebar'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { products } from '@/lib/products'
import { ChevronDown } from 'lucide-react'

const ITEMS_PER_PAGE = 12

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState('popular')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam)
  const [filteredProducts, setFilteredProducts] = useState(products)

  // Filter products based on category from URL
  useEffect(() => {
    let filtered = products
    
    if (selectedCategory) {
      filtered = products.filter(p => p.category === selectedCategory)
    }
    
    setFilteredProducts(filtered)
    setCurrentPage(1)
  }, [selectedCategory])

  // Update category when URL changes
  useEffect(() => {
    setSelectedCategory(categoryParam)
  }, [categoryParam])

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category)
  }

  const handlePriceChange = (range: { min: number; max: number }) => {
    let filtered = products
    
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }
    
    filtered = filtered.filter(p => p.price >= range.min && p.price <= range.max)
    setFilteredProducts(filtered)
    setCurrentPage(1)
  }

  const handleBrandChange = (brands: string[]) => {
    let filtered = products
    
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }
    
    if (brands.length > 0) {
      filtered = filtered.filter(p => brands.includes(p.brand))
    }
    
    setFilteredProducts(filtered)
    setCurrentPage(1)
  }

  const handleRatingChange = (rating: number) => {
    let filtered = products
    
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }
    
    if (rating > 0) {
      filtered = filtered.filter(p => p.rating >= rating)
    }
    
    setFilteredProducts(filtered)
    setCurrentPage(1)
  }

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts]
    if (sortBy === 'price-low') {
      sorted.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      sorted.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'popular') {
      sorted.sort((a, b) => b.reviews - a.reviews)
    }
    return sorted
  }, [filteredProducts, sortBy])

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-muted py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Electronics', href: '/products' },
            { label: selectedCategory || 'All Products' },
          ]} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <FilterSidebar
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
                onPriceChange={handlePriceChange}
                onBrandChange={handleBrandChange}
                onRatingChange={handleRatingChange}
              />
            </div>

            {/* Products */}
            <div className="lg:col-span-3">
              {/* Header with Sort */}
              <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg border border-border">
                <p className="text-sm font-medium">
                  Showing <span className="text-primary font-bold">{paginatedProducts.length}</span> of{' '}
                  <span className="text-primary font-bold">{sortedProducts.length}</span> products
                </p>
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-muted-foreground">Sort by:</label>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value)
                      setCurrentPage(1)
                    }}
                    className="px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>

              {/* Products Grid */}
              {paginatedProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg mb-4">No products found matching your filters.</p>
                  <button
                    onClick={() => {
                      setFilteredProducts(products)
                      setCurrentPage(1)
                    }}
                    className="text-primary font-semibold hover:text-blue-700"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-border rounded-lg hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>

                  {[...Array(Math.min(5, totalPages))].map((_, i) => {
                    const pageNum = i + 1
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                          currentPage === pageNum
                            ? 'bg-primary text-white'
                            : 'border border-border hover:bg-muted'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  })}

                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <span className="px-2 py-2">...</span>
                  )}

                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-border rounded-lg hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
