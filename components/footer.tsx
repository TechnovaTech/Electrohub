import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-foreground text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">ElectroHub</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-secondary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Press</Link></li>
            </ul>
          </div>

          {/* For Buyers */}
          <div>
            <h3 className="font-bold text-lg mb-4">For Buyers</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-secondary transition-colors">Electronics</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Featured</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Best Deals</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Offers</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-secondary transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">FAQs</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-bold text-lg mb-4">Policies</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-secondary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Returns Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to get special offers and updates!</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button className="bg-secondary hover:bg-orange-600 px-4 py-2 rounded-md font-medium transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Social and Copyright */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex gap-4 mb-4 md:mb-0">
            <a href="#" className="hover:text-secondary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <p className="text-sm text-center md:text-right">
            © 2024 ElectroHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
