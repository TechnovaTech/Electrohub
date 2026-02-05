'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { User, Package, Heart, LogOut, Mail, Phone } from 'lucide-react'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('profile')

  const userData = {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 98765 43210',
    address: '123 Main St, City, State 123456',
    joinDate: 'Jan 15, 2024',
  }

  const orders = [
    {
      id: '#ORD-001',
      date: 'Jan 10, 2024',
      items: 2,
      total: '₹34,998',
      status: 'Delivered',
      statusColor: 'bg-green-100 text-green-800',
    },
    {
      id: '#ORD-002',
      date: 'Jan 8, 2024',
      items: 1,
      total: '₹12,999',
      status: 'In Transit',
      statusColor: 'bg-blue-100 text-blue-800',
    },
    {
      id: '#ORD-003',
      date: 'Jan 5, 2024',
      items: 3,
      total: '₹79,998',
      status: 'Processing',
      statusColor: 'bg-yellow-100 text-yellow-800',
    },
  ]

  const wishlistItems = [
    { id: 1, name: 'iPhone 15 Pro Max', price: '₹199,999', image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=300&h=300&fit=crop' },
    { id: 2, name: 'Samsung 65" 4K Smart TV', price: '₹85,999', image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=300&h=300&fit=crop' },
    { id: 3, name: 'MacBook Pro 16" M3 Max', price: '₹279,999', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop' },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Breadcrumbs */}
      <div className="bg-muted py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: 'Dashboard' },
          ]} />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {/* Profile Card */}
            <div className="bg-white border border-border rounded-lg p-6 md:col-span-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  JD
                </div>
                <div>
                  <h2 className="font-bold text-lg">{userData.name}</h2>
                  <p className="text-sm text-muted-foreground">Member since {userData.joinDate}</p>
                </div>
              </div>
            </div>

            {/* Sidebar Navigation */}
            <div className="md:col-span-3 bg-white border border-border rounded-lg p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === 'profile'
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <User className="w-5 h-5" />
                  Profile
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === 'wishlist'
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  Wishlist
                </button>
              </div>

              {/* Tab Content */}
              <div className="border-t border-border pt-6">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-lg mb-4">Personal Information</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                          <p className="font-medium">{userData.name}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Email</label>
                            <p className="font-medium">{userData.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Phone</label>
                            <p className="font-medium">{userData.phone}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-4">Address</h3>
                      <p className="text-muted-foreground">{userData.address}</p>
                      <button className="mt-4 text-primary font-semibold hover:text-blue-700">
                        Edit Address
                      </button>
                    </div>
                  </div>
                )}

                {/* Wishlist Tab */}
                {activeTab === 'wishlist' && (
                  <div>
                    <h3 className="font-bold text-lg mb-4">Your Wishlist</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {wishlistItems.map((item) => (
                        <div key={item.id} className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
                          <div className="bg-muted h-40 overflow-hidden">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                            />
                          </div>
                          <div className="p-3">
                            <p className="font-medium line-clamp-2 text-sm mb-2">{item.name}</p>
                            <p className="font-bold text-primary mb-3">{item.price}</p>
                            <div className="flex gap-2">
                              <button className="flex-1 bg-secondary text-white py-2 rounded text-sm font-medium hover:bg-orange-600 transition-colors">
                                Add to Cart
                              </button>
                              <button className="flex-1 border border-destructive text-destructive hover:bg-destructive/10 py-2 rounded text-sm font-medium transition-colors">
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
