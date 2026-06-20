import { Link, NavLink } from 'react-router-dom'
import { ShoppingCart, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import logo from '../assets/al-azish-logo.png'

export default function Navbar() {
  const { items } = useCart()
  const count = items.reduce((s, i) => s + i.qty, 0)

  const [open, setOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Custom Order', path: '/custom' },
    { name: 'Contact', path: '/contact' }
  ]

  return (
    <header className="bg-cream/90 backdrop-blur sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} className="h-14 w-auto" alt="logo" />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? 'text-wood font-semibold'
                    : 'text-gray-600 hover:text-wood'
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative">
              <ShoppingCart className="text-wood" />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-wood text-white text-xs px-1 rounded-full">
                  {count}
                </span>
              )}
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="md:hidden text-2xl"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
<AnimatePresence>
  {open && (
    <div className="fixed inset-0 z-[9999]">

      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setOpen(false)}
      />

      {/* MENU PANEL */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.45, ease: 'easeInOut' }}
        className="fixed top-0 right-0 h-full w-full bg-white z-[10000] flex flex-col"
      >

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b bg-white">
          <h2 className="text-wood font-serif text-xl">Menu</h2>
          <button onClick={() => setOpen(false)}>
            <X size={26} />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col p-6 gap-3 bg-white flex-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-lg px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-wood text-white'
                    : 'text-gray-800 hover:bg-gray-100'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

      </motion.div>
    </div>
  )}
</AnimatePresence>
    </header>
  )
}