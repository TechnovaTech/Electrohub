'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartItemCard } from '@/components/cart-item-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { useCart } from '@/lib/CartContext'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const { cart } = useCart()

  const cartProducts = cart

  const handleQuantityChange = (productId: number, quantity: number) => {
    // This would be handled by the cart context
    console.log('Update quantity:', productId, quantity)
  }

  const handleRemove = (productId: number) => {
    // This would be handled by the cart context
    console.log('Remove item:', productId)
  }

  const subtotal = cartProducts.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0)
  const shipping = subtotal > 500 ? 0 : 49
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-muted py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Cart' },
          ]} />
        </div>
      </div>

      {/* Main Content */}
      {cartProducts.length > 0 ? (
        <div className="flex-1 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="md:col-span-2">
                <div className="space-y-4">
                  {cartProducts.map((product) => (
                    <CartItemCard
                      key={product.id}
                      product={product}
                      quantity={product.quantity || 1}
                      onQuantityChange={(qty) => handleQuantityChange(product.id, qty)}
                      onRemove={() => handleRemove(product.id)}
                    />
                  ))}
                </div>

                {/* Continue Shopping */}
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:text-blue-700 mt-6 transition-colors"
                >
                  ← Continue Shopping
                </Link>
              </div>

              {/* Order Summary */}
              <div className="md:col-span-1">
                <div className="bg-white border border-border rounded-lg p-6 sticky top-24 h-fit">
                  <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                  <div className="space-y-4 pb-6 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Shipping
                        {shipping === 0 && <span className="text-green-600 ml-2">(FREE)</span>}
                      </span>
                      <span className="font-medium">₹{shipping.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (10%)</span>
                      <span className="font-medium">₹{tax.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-lg font-bold my-6">
                    <span>Total</span>
                    <span className="text-primary">₹{total.toLocaleString()}</span>
                  </div>

                  <Link
                    href="/checkout"
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 mb-3"
                  >
                    Proceed to Checkout <ArrowRight className="w-5 h-5" />
                  </Link>

                  <button className="w-full border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors">
                    Continue Shopping
                  </button>

                  {/* Benefits */}
                  <div className="mt-6 space-y-3 pt-6 border-t border-border">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-green-600">✓</span>
                      <span>Free Shipping on orders above ₹500</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-green-600">✓</span>
                      <span>Easy 30-day returns</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-green-600">✓</span>
                      <span>100% Authentic products</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center py-12">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 text-muted mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some products to get started!</p>
            <Link
              href="/products"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
