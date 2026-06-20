import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

export default function Cart() {
  const { items, updateQty, remove } = useCart()

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const delivery = subtotal > 20000 ? 0 : 250
  const total = subtotal + delivery

  return (
    <main className="bg-[#faf7f2] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="font-serif text-3xl text-wood"
        >
          Your Cart
        </motion.h2>

        {/* Empty Cart */}
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mt-10 text-center bg-white p-10 rounded-xl shadow"
          >
            <p className="text-gray-600 mb-4">Your cart is empty</p>
            <Link
              to="/products"
              className="inline-block bg-wood text-cream px-6 py-3 rounded-lg hover:scale-105 transition"
            >
              Shop Now
            </Link>
          </motion.div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Items */}
            <div className="md:col-span-2 space-y-4">
              {items.map((i, index) => (
                <motion.div
                  key={i.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl shadow"
                >
                  <img
                    src={i.image}
                    alt={i.name}
                    className="w-24 h-20 object-cover rounded-lg"
                  />

                  <div className="flex-1 text-left">
                    <div className="font-medium text-wood">{i.name}</div>
                    <div className="text-sm text-gray-600">₹{i.price}</div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(i.id, Math.max(1, i.qty - 1))}
                      className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200"
                    >
                      -
                    </button>

                    <div className="min-w-[20px] text-center">{i.qty}</div>

                    <button
                      onClick={() => updateQty(i.id, i.qty + 1)}
                      className="px-3 py-1 bg-gray-100 rounded hover:bg-gray-200"
                    >
                      +
                    </button>

                    <button
                      onClick={() => remove(i.id)}
                      className="text-red-500 ml-3 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <motion.aside
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="p-5 bg-white rounded-xl shadow h-fit"
            >
              <h3 className="text-lg font-semibold text-wood mb-4">
                Order Summary
              </h3>

              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <strong>₹{subtotal}</strong>
                </div>

                <div className="flex justify-between">
                  <span>Delivery</span>
                  <strong>₹{delivery}</strong>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-bold text-wood">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block mt-6 text-center bg-wood text-cream px-4 py-3 rounded-lg hover:scale-105 transition"
              >
                Checkout
              </Link>
            </motion.aside>
          </div>
        )}
      </div>
    </main>
  )
}