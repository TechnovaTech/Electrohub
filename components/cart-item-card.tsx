'use client';

import { Trash2, Plus, Minus } from 'lucide-react'
import type { Product } from '@/lib/products'

interface CartItemProps {
  product: Product
  quantity: number
  onQuantityChange?: (quantity: number) => void
  onRemove?: () => void
}

export function CartItemCard({ product, quantity, onQuantityChange, onRemove }: CartItemProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <div className="bg-white border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        {/* Image */}
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-24 h-24 rounded-lg object-cover"
        />

        {/* Details */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-xs text-muted-foreground font-medium">{product.brand}</p>
              <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
            </div>
            {discount > 0 && (
              <span className="bg-destructive text-white text-xs px-2 py-1 rounded font-bold">
                -{discount}%
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex text-yellow-400 text-sm">
              {[...Array(5)].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>

          {/* Price and Quantity */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-primary text-lg">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Quantity Control */}
            <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
              <button
                onClick={() => onQuantityChange?.(Math.max(1, quantity - 1))}
                className="p-1 hover:bg-white rounded transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                onClick={() => onQuantityChange?.(quantity + 1)}
                className="p-1 hover:bg-white rounded transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Remove Button */}
        <button
          onClick={onRemove}
          className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-colors"
          aria-label="Remove from cart"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Subtotal */}
      <div className="mt-4 pt-4 border-t border-border text-right">
        <p className="text-sm text-muted-foreground mb-1">Subtotal</p>
        <p className="font-bold text-lg text-primary">
          ₹{(product.price * quantity).toLocaleString()}
        </p>
      </div>
    </div>
  )
}
