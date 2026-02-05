'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { products } from '@/lib/products'
import { Heart, ShoppingCart, Share2, Truck, Shield, RefreshCw, Check } from 'lucide-react'
import { useParams } from 'next/navigation'
import { useCart } from '@/lib/CartContext'

export default function ProductDetailsPage() {
  const params = useParams()
  const productId = parseInt(params.id as string)
  const product = products.find((p) => p.id === productId)
  const { addToCart, addToWishlist, wishlist, showCartPopup, showWishlistPopup } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  const isInWishlist = wishlist.some(item => item.id === productId)

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground">Sorry, we couldn't find the product you're looking for.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-muted py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: product.category, href: `/products?category=${product.category}` },
            { label: product.name },
          ]} />
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Image Gallery - Left Side */}
            <div className="order-1 sticky top-4">
              <div className="bg-muted rounded-lg overflow-hidden mb-4 h-[600px] relative">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                {discount > 0 && (
                  <div className="absolute top-4 left-4 bg-destructive text-white px-3 py-1 rounded-lg font-bold text-sm">
                    -{discount}% OFF
                  </div>
                )}
              </div>
              {/* Thumbnail images placeholder */}
              <div className="flex gap-2 overflow-x-auto">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex-shrink-0 w-20 h-20 bg-muted rounded-lg overflow-hidden border-2 border-transparent hover:border-primary cursor-pointer transition-colors">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={`${product.name} view ${i}`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info - Right Side */}
            <div className="order-2">

              <p className="text-muted-foreground text-sm font-medium mb-2">{product.brand}</p>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

              {/* Description */}
              <p className="text-muted-foreground mb-6">{product.description}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-4xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                <span className="text-xl text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              </div>

              {/* Trust Badges */}
              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span>100% Original & Authentic</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="w-5 h-5 text-blue-600" />
                  <span>Free Shipping on orders above ₹500</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <RefreshCw className="w-5 h-5 text-orange-600" />
                  <span>30-day Money Back Guarantee</span>
                </div>
              </div>

              {/* Quantity and Buttons */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-4">
                  <label className="font-semibold">Quantity:</label>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-muted transition-colors"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-muted transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => addToCart(product, quantity)}
                    className="flex-1 bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button className="flex-1 border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors">
                    Buy Now
                  </button>
                </div>

                <button 
                  onClick={() => addToWishlist(product)}
                  className={`w-full flex items-center justify-center gap-2 py-3 border rounded-lg transition-colors ${
                    isInWishlist 
                      ? 'border-red-500 bg-red-50 text-red-600' 
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                  <span>{isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <button className="w-full flex items-center justify-center gap-2 py-3 border border-border rounded-lg hover:bg-muted transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>


          {/* Related Products */}
          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Cart Popup */}
      {showCartPopup && (
        <div className="fixed bottom-4 right-4 bg-black text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2">
          <Check className="w-5 h-5" />
          <span>Added to Cart!</span>
        </div>
      )}

      {/* Wishlist Popup */}
      {showWishlistPopup && (
        <div className="fixed bottom-4 right-4 bg-black text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2">
          <Heart className="w-5 h-5 fill-current" />
          <span>Added to Wishlist!</span>
        </div>
      )}
    </div>
  )
}
