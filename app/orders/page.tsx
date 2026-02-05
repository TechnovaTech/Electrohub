'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { products } from '@/lib/products'
import { Package, Truck, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

export default function OrdersPage() {
  const orders = [
    {
      id: '#ORD123456',
      date: '2024-01-15',
      status: 'Delivered',
      total: 275998,
      items: [
        { productId: 1, quantity: 1 },
        { productId: 4, quantity: 2 },
      ]
    },
    {
      id: '#ORD123455',
      date: '2024-01-10',
      status: 'Shipped',
      total: 149999,
      items: [
        { productId: 7, quantity: 1 },
      ]
    },
    {
      id: '#ORD123454',
      date: '2024-01-05',
      status: 'Processing',
      total: 12999,
      items: [
        { productId: 8, quantity: 1 },
      ]
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'Shipped':
        return <Truck className="w-5 h-5 text-blue-600" />
      case 'Processing':
        return <Clock className="w-5 h-5 text-orange-600" />
      default:
        return <Package className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'Shipped':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'Processing':
        return 'text-orange-600 bg-orange-50 border-orange-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-muted py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'My Orders' },
          ]} />
        </div>
      </div>

      {/* Orders List */}
      <div className="flex-1 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-8">My Orders</h1>

          {orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map((order) => {
                const orderProducts = order.items
                  .map((item) => {
                    const product = products.find((p) => p.id === item.productId)
                    return product ? { ...product, quantity: item.quantity } : null
                  })
                  .filter(Boolean)

                return (
                  <div key={order.id} className="bg-white border border-border rounded-lg p-6">
                    {/* Order Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 pb-4 border-b border-border">
                      <div className="flex items-center gap-4 mb-2 md:mb-0">
                        <div>
                          <h3 className="font-bold text-lg">{order.id}</h3>
                          <p className="text-sm text-muted-foreground">
                            Ordered on {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          {order.status}
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">₹{order.total.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">{order.items.length} item(s)</p>
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-3 mb-4">
                      {orderProducts.map((product) => (
                        <div key={product.id} className="flex gap-4">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold">{product.name}</h4>
                            <p className="text-sm text-muted-foreground">{product.brand}</p>
                            <p className="text-sm">Qty: {product.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">₹{(product.price * (product.quantity || 1)).toLocaleString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Actions */}
                    <div className="flex gap-3 pt-4 border-t border-border">
                      <Link
                        href="/order-details"
                        className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
                      >
                        View Details
                      </Link>
                      {order.status === 'Delivered' && (
                        <button className="px-4 py-2 border border-border text-muted-foreground rounded-lg hover:bg-muted transition-colors">
                          Reorder
                        </button>
                      )}
                      {order.status !== 'Delivered' && (
                        <button className="px-4 py-2 border border-border text-muted-foreground rounded-lg hover:bg-muted transition-colors">
                          Track Order
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-muted mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">No Orders Yet</h2>
              <p className="text-muted-foreground mb-6">You haven't placed any orders yet.</p>
              <Link
                href="/products"
                className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}