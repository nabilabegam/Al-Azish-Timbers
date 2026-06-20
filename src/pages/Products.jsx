import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

export default function Products() {
  const { addToCart } = useCart()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const cats = ['All', ...new Set(products.map((p) => p.category))]

  const filtered = useMemo(() => {
    return products.filter(
      (p) =>
        (cat === 'All' || p.category === cat) &&
        p.name.toLowerCase().includes(q.toLowerCase())
    )
  }, [q, cat])

  return (
    <main className="bg-[#faf7f2] min-h-screen">
      {/* Hero Section */}
      <section className="bg-wood text-cream py-16">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-7xl mx-auto px-4 text-center"
        >
          <h1 className="font-serif text-4xl md:text-5xl mb-4">
            Our Products
          </h1>
          <p className="text-cream/80 max-w-2xl mx-auto">
            Explore premium handcrafted wooden furniture, doors, pillars, and more.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* Search + Filter */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row gap-4 justify-between mb-8"
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products..."
            className="border px-4 py-3 rounded-lg w-full md:w-[300px]"
          />

          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="border px-4 py-3 rounded-lg"
          >
            {cats.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </motion.div>

        {/* Category Listing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full transition duration-300 ${
                cat === c
                  ? 'bg-wood text-cream'
                  : 'bg-white border text-gray-700'
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Result Count */}
        <div className="mb-6 text-gray-600">
          Showing <span className="font-bold">{filtered.length}</span> products
        </div>

        {/* Products Grid */}
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((p, index) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: 'easeOut'
                }}
              >
                <ProductCard
                  product={p}
                  onAdd={(it) => addToCart(it, 1)}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center py-20"
          >
            <h3 className="text-2xl font-semibold mb-3">No Products Found</h3>
            <p className="text-gray-500">
              Try another search term or category.
            </p>
          </motion.div>
        )}
      </section>

      {/* Extra Section */}
      <section className="bg-white py-16 mt-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-5xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl font-serif text-wood mb-4">
            Need Custom Wooden Products?
          </h2>
          <p className="text-gray-600 mb-6">
            We create custom furniture, doors, pillars, and swings based on your design.
          </p>
          <button className="bg-wood text-cream px-8 py-3 rounded-lg hover:scale-105 transition duration-300">
            Request Custom Order
          </button>
        </motion.div>
      </section>
    </main>
  )
}