import { motion } from 'framer-motion'

export default function CustomOrder() {
  return (
    <main className="bg-[#faf7f2] min-h-screen">
      {/* Hero */}
      <section className="bg-wood text-cream py-16">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-5xl mx-auto px-4 text-center"
        >
          <h1 className="font-serif text-4xl md:text-5xl mb-4">
            Custom Wooden Orders
          </h1>
          <p className="text-cream/80 max-w-2xl mx-auto">
            Need a custom wooden pillar, door, furniture, or swing? Share your
            requirements and get a personalized quote.
          </p>
        </motion.div>
      </section>

      {/* Form Section */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h2 className="font-serif text-3xl text-wood mb-2">
            Request Custom Order
          </h2>
          <p className="text-gray-600 mb-8">
            Tell us about your project and we’ll contact you soon.
          </p>

          <form className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <input
                placeholder="Full Name"
                className="w-full border px-4 py-3 rounded-lg"
              />

              <input
                placeholder="Phone Number"
                className="w-full border px-4 py-3 rounded-lg"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <input
                placeholder="Email Address"
                className="w-full border px-4 py-3 rounded-lg"
              />

              <select className="w-full border px-4 py-3 rounded-lg">
                <option>Product Type</option>
                <option>Pillar</option>
                <option>Door</option>
                <option>Furniture</option>
                <option>Swing</option>
              </select>
            </div>

            <input
              placeholder="Preferred Design"
              className="w-full border px-4 py-3 rounded-lg"
            />

            <input
              placeholder="Dimensions (L × W × H)"
              className="w-full border px-4 py-3 rounded-lg"
            />

            <input
              placeholder="Budget"
              className="w-full border px-4 py-3 rounded-lg"
            />

            <div className="border-2 border-dashed rounded-xl p-6 text-center">
              <p className="text-gray-600 mb-2">
                Upload reference image/design
              </p>
              <input type="file" className="w-full" />
            </div>

            <textarea
              placeholder="Additional Notes"
              rows="5"
              className="w-full border px-4 py-3 rounded-lg"
            />

            <button className="bg-wood text-cream px-8 py-3 rounded-lg font-semibold hover:scale-105 transition duration-300">
              Submit Request
            </button>
          </form>
        </motion.div>
      </section>

      {/* Process */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-3xl font-serif text-wood mb-12"
        >
          How It Works
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: '1. Submit Request',
              desc: 'Share product type, design, dimensions, and requirements.'
            },
            {
              title: '2. Get Quote',
              desc: 'Our team reviews your request and provides pricing.'
            },
            {
              title: '3. Production & Delivery',
              desc: 'We craft and deliver your custom wooden masterpiece.'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: 'easeOut'
              }}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-6 rounded-xl shadow"
            >
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}