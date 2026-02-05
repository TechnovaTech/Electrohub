'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { useCart } from '@/lib/CartContext'
import { Trash2, Heart } from 'lucide-react'

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useCart()

  const handleRemove = (productId: number) => {
    removeFromWishlist(productId)
  }

  const handleMoveToCart = (product: any) => {
    addToCart(product)
    removeFromWishlist(product.id)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-muted py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Wishlist' },
          ]} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {wishlist.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl font-bold">My Wishlist</h1>
                  <p className="text-muted-foreground mt-2">{wishlist.length} items saved</p>
                </div>
                {wishlist.length > 0 && (
                  <button className="text-destructive font-semibold hover:text-red-700 flex items-center gap-2 transition-colors">
                    <Trash2 className="w-5 h-5" />
                    Clear Wishlist
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {wishlist.map((product) => (
                  <div key={product.id} className="relative">
                    <ProductCard product={product} />
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="flex-1 bg-primary text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleRemove(product.id)}
                        className="px-4 py-2 bg-destructive text-white rounded-lg hover:bg-red-600 transition-colors"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Similar Products Section */}
              <div className="mt-12 pt-8 border-t border-border">
                <h2 className="text-2xl font-bold mb-6">You might also like</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.slice(6, 10).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Heart className="w-16 h-16 text-muted mb-4" />
              <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-6 max-w-md">
                Add your favorite products to your wishlist. They'll be saved for later so you can review them anytime.
              </p>
              <a
                href="/products"
                className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </a>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
