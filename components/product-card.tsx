'use client'

import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { useRouter } from 'next/navigation'
import type { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter()
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault()
    router.push(`/product/${product.id}`)
  }

  return (
    <div onClick={handleCardClick} className="product-card group cursor-pointer">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-muted h-48">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg"
            }}
          />

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="discount-badge">
              -{discount}%
            </div>
          )}

          {/* Wishlist Button */}
          <button className="absolute top-3 left-3 bg-white rounded-full p-2 shadow-md hover:bg-secondary hover:text-white transition-colors opacity-0 group-hover:opacity-100">
            <Heart className="w-4 h-4" fill="currentColor" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Brand */}
          <p className="text-xs text-muted-foreground font-medium">{product.brand}</p>

          {/* Name */}
          <h3 className="font-semibold text-sm line-clamp-2 mt-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Price Section */}
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button className="w-full mt-4 bg-secondary text-white py-2 rounded-md font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300">
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
    </div>
  )
}
