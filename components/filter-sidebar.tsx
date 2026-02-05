'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { brands, priceRanges, categories } from '@/lib/products'

interface FilterSidebarProps {
  selectedCategory?: string | null
  onCategoryChange?: (category: string | null) => void
  onPriceChange?: (range: { min: number; max: number }) => void
  onBrandChange?: (brands: string[]) => void
  onRatingChange?: (rating: number) => void
}

export function FilterSidebar({ 
  selectedCategory,
  onCategoryChange, 
  onPriceChange, 
  onBrandChange, 
  onRatingChange 
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    brand: true,
  })

  const [selectedPrice, setSelectedPrice] = useState<{ min: number; max: number } | null>(null)
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedRating, setSelectedRating] = useState<number>(0)

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handlePriceChange = (range: { min: number; max: number }) => {
    setSelectedPrice(range)
    onPriceChange?.(range)
  }

  const handleBrandChange = (brand: string) => {
    const updated = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand]
    setSelectedBrands(updated)
    onBrandChange?.(updated)
  }

  const handleRatingChange = (rating: number) => {
    setSelectedRating(rating)
    onRatingChange?.(rating)
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="bg-white border border-border rounded-lg p-4">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full font-semibold text-foreground hover:text-primary transition-colors"
        >
          Category
          <ChevronDown
            className={`w-5 h-5 transition-transform ${expandedSections.category ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.category && (
          <div className="mt-4 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={!selectedCategory}
                onChange={() => onCategoryChange?.(null)}
                className="w-4 h-4 rounded-full accent-primary"
              />
              <span className="text-sm text-foreground hover:text-primary transition-colors">
                All Categories
              </span>
            </label>
            {categories.map((category) => (
              <label key={category.name} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === category.name}
                  onChange={() => onCategoryChange?.(category.name)}
                  className="w-4 h-4 rounded-full accent-primary"
                />
                <span className="text-sm text-foreground hover:text-primary transition-colors flex items-center gap-2">
                  <span>{category.icon}</span>
                  {category.name}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
      {/* Price Filter */}
      <div className="bg-white border border-border rounded-lg p-4">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full font-semibold text-foreground hover:text-primary transition-colors"
        >
          Price
          <ChevronDown
            className={`w-5 h-5 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.price && (
          <div className="mt-4 space-y-3">
            {priceRanges.map((range, index) => (
              <label key={index} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={selectedPrice?.min === range.min && selectedPrice?.max === range.max}
                  onChange={() => handlePriceChange(range)}
                  className="w-4 h-4 rounded-full accent-primary"
                />
                <span className="text-sm text-foreground hover:text-primary transition-colors">
                  {range.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter */}
      <div className="bg-white border border-border rounded-lg p-4">
        <button
          onClick={() => toggleSection('brand')}
          className="flex items-center justify-between w-full font-semibold text-foreground hover:text-primary transition-colors"
        >
          Brand
          <ChevronDown
            className={`w-5 h-5 transition-transform ${expandedSections.brand ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.brand && (
          <div className="mt-4 space-y-3">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                  className="w-4 h-4 rounded accent-primary"
                />
                <span className="text-sm text-foreground hover:text-primary transition-colors">
                  {brand}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Clear Filters */}
      {(selectedCategory || selectedPrice || selectedBrands.length > 0) && (
        <button
          onClick={() => {
            onCategoryChange?.(null)
            setSelectedPrice(null)
            setSelectedBrands([])
            setSelectedRating(0)
            onPriceChange?.({ min: 0, max: Infinity })
            onBrandChange?.([])
            onRatingChange?.(0)
          }}
          className="w-full py-2 px-4 border border-destructive text-destructive hover:bg-destructive/10 rounded-lg font-medium transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  )
}
