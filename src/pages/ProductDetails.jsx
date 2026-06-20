import { useParams } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)

  if (!product) return <div className="p-12">Product not found</div>

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <main className="bg-[#faf7f2] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">

        {/* Product Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-8">
          
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-xl shadow"
            />
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="font-serif text-4xl text-wood">
              {product.name}
            </h1>

            <div className="mt-4 text-3xl font-bold">
              ₹{product.price}
            </div>

            <p className="mt-4 text-gray-600 leading-7">
              {product.short}
            </p>

            {/* Quantity */}
            <div className="mt-6">
              <label className="font-semibold">Quantity</label>
              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={() => qty > 1 && setQty(qty - 1)}
                  className="px-4 py-2 border rounded"
                >
                  -
                </button>

                <span className="text-lg">{qty}</span>

                <button
                  onClick={() => setQty(qty + 1)}
                  className="px-4 py-2 border rounded"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex gap-4 flex-wrap">
              <button
                onClick={() => addToCart(product, qty)}
                className="bg-wood text-cream px-6 py-3 rounded-lg"
              >
                Add to Cart
              </button>

              <button className="border px-6 py-3 rounded-lg">
                Buy Now
              </button>
            </div>

            {/* Delivery Info */}
            <div className="mt-8 border-t pt-6 space-y-3 text-gray-600">
              <p>🚚 Free Delivery Available</p>
              <p>🛡 Premium Quality Wood</p>
              <p>🔨 Customization Available</p>
            </div>
          </motion.div>
        </div>

        {/* Specifications */}
        <section className="mt-12 bg-white rounded-2xl shadow p-8">
          <h2 className="text-2xl font-serif text-wood mb-6">
            Product Specifications
          </h2>

          <div className="grid md:grid-cols-2 gap-4 text-gray-700">
            <p><strong>Material:</strong> Premium Teak Wood</p>
            <p><strong>Finish:</strong> Natural Polish</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Availability:</strong> In Stock</p>
          </div>
        </section>

        {/* Reviews */}
        <section className="mt-12 bg-white rounded-2xl shadow p-8">
          <h2 className="text-2xl font-serif text-wood mb-6">
            Customer Reviews
          </h2>

          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold">Rahul</h4>
              <p className="text-yellow-500">★★★★★</p>
              <p className="text-gray-600 mt-2">
                Excellent craftsmanship and premium quality.
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <h4 className="font-semibold">Priya</h4>
              <p className="text-yellow-500">★★★★★</p>
              <p className="text-gray-600 mt-2">
                Beautiful finishing and timely delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-12">
          <h2 className="text-3xl font-serif text-wood mb-6">
            Related Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((item) => (
              <div key={item.id} className="bg-white shadow rounded-xl p-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-cover rounded-lg"
                />
                <h3 className="mt-4 font-semibold">{item.name}</h3>
                <p className="text-gray-600">₹{item.price}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}