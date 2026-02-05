'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { products } from '@/lib/products'
import { CheckCircle, Package, Truck, MapPin, Calendar } from 'lucide-react'
import Link from 'next/link'

export default function OrderDetailsPage() {
  const orderId = '#ORD123456'
  const orderDate = '15/01/2024'
  
  const orderItems = [
    { productId: 1, quantity: 1 },
    { productId: 4, quantity: 2 },
  ]

  const orderProducts = orderItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return product ? { ...product, quantity: item.quantity } : null
    })
    .filter(Boolean)

  const subtotal = orderProducts.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0)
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
            { label: 'Orders', href: '/orders' },
            { label: 'Order Details' },
          ]} />
        </div>
      </div>

      {/* Order Success */}
      <div className="flex-1 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-green-800 mb-2">Order Placed Successfully!</h1>
            <p className="text-green-700 mb-4">Thank you for your purchase. Your order has been confirmed.</p>
            <p className="text-sm text-green-600">Order ID: <span className="font-bold">{orderId}</span></p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Order Details */}
            <div className="md:col-span-2 space-y-6">
              {/* Order Info */}
              <div className="bg-white border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Order Information</h2>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Order Date:</span>
                    <span className="font-medium">{orderDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Status:</span>
                    <span className="font-medium text-green-600">Confirmed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Delivery:</span>
                    <span className="font-medium">3-5 Business Days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Payment:</span>
                    <span className="font-medium">Cash on Delivery</span>
                  </div>
                </div>
              </div>

              {/* Ordered Items */}
              <div className="bg-white border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Ordered Items</h2>
                <div className="space-y-4">
                  {orderProducts.map((product) => (
                    <div key={product.id} className="flex gap-4 p-4 border border-border rounded-lg">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.brand}</p>
                        <p className="text-sm">Quantity: {product.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">₹{(product.price * (product.quantity || 1)).toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground line-through">
                          ₹{(product.originalPrice * (product.quantity || 1)).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="md:col-span-1">
              <div className="bg-white border border-border rounded-lg p-6 sticky top-24 h-fit">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                
                <div className="space-y-3 pb-4 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Shipping {shipping === 0 && <span className="text-green-600">(FREE)</span>}
                    </span>
                    <span>₹{shipping.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span>₹{tax.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-bold my-4">
                  <span>Total Paid</span>
                  <span className="text-primary">₹{total.toLocaleString()}</span>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/products"
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                  >
                    Continue Shopping
                  </Link>
                  <Link
                    href="/orders"
                    className="w-full border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors flex items-center justify-center"
                  >
                    View All Orders
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}