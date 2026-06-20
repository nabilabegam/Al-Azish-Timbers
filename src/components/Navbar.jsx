import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import logo from '../assets/al-azish-logo.png'

export default function Navbar() {
  const { items } = useCart()
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <header className="bg-cream/80 backdrop-blur sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logo}
                alt="Al-Azish Logo"
                className="h-14 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'text-wood font-medium' : 'text-gray-600'
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? 'text-wood font-medium' : 'text-gray-600'
              }
            >
              Products
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? 'text-wood font-medium' : 'text-gray-600'
              }
            >
              About
            </NavLink>

            <NavLink
              to="/custom"
              className={({ isActive }) =>
                isActive ? 'text-wood font-medium' : 'text-gray-600'
              }
            >
              Custom Order
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? 'text-wood font-medium' : 'text-gray-600'
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Cart */}
          <div className="flex items-center gap-3">
            <Link to="/cart" className="relative p-2 rounded-md hover:bg-sand/30">
              <ShoppingCart className="text-wood" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-wood text-white text-xs px-1 rounded-full">
                  {count}
                </span>
              )}
            </Link>

            <button className="md:hidden p-2">☰</button>
          </div>
        </div>
      </div>
    </header>
  )
}