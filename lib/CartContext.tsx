'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { Product } from '@/lib/products'

interface CartItem extends Product {
  quantity: number
}

interface CartContextType {
  cart: CartItem[]
  wishlist: Product[]
  addToCart: (product: Product, quantity?: number) => void
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: number) => void
  cartCount: number
  wishlistCount: number
  showCartPopup: boolean
  showWishlistPopup: boolean
  setShowCartPopup: (show: boolean) => void
  setShowWishlistPopup: (show: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Product[]>([])
  const [showCartPopup, setShowCartPopup] = useState(false)
  const [showWishlistPopup, setShowWishlistPopup] = useState(false)

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { ...product, quantity }]
    })
    setShowCartPopup(true)
    setTimeout(() => setShowCartPopup(false), 2000)
  }

  const addToWishlist = (product: Product) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) return prev
      return [...prev, product]
    })
    setShowWishlistPopup(true)
    setTimeout(() => setShowWishlistPopup(false), 2000)
  }

  const removeFromWishlist = (productId: number) => {
    setWishlist(prev => prev.filter(item => item.id !== productId))
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const wishlistCount = wishlist.length

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      addToCart,
      addToWishlist,
      removeFromWishlist,
      cartCount,
      wishlistCount,
      showCartPopup,
      showWishlistPopup,
      setShowCartPopup,
      setShowWishlistPopup
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}