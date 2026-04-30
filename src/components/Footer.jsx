import { Link } from 'react-router-dom'
import { Car } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const { isAdmin } = useAuth()

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Cars', path: '/cars' },
    { name: 'Dashboard', path: '/dashboard' },
    ...(isAdmin ? [{ name: 'Admin', path: '/admin' }] : [])
  ]

  return (
    <footer className="bg-[#0d0d0d] border-t border-[#1a1a1a] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Car className="h-8 w-8 text-[#e63022]" />
              <span className="font-heading text-2xl text-[#f5f2ee]">LUXE RENTALS</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Premium car rentals for every journey.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xl text-[#f5f2ee] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#e63022] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-xl text-[#f5f2ee] mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: support@luxerentals.com</li>
              <li>Phone: +91 9876543210</li>
              <li>Location: Hyderabad, India</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#1a1a1a] mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 Luxe Rentals. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
