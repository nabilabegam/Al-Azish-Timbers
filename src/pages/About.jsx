import { motion } from 'framer-motion'

export default function About() {
  return (
    <main className="bg-[#faf7f2] text-gray-800">

      {/* Hero Section */}
      <section className="relative h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(78,52,46,0.6), rgba(78,52,46,0.6)), url(https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1600)"
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center px-4"
        >
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
            About WoodenCraft
          </h1>
          <p className="text-white/90 max-w-2xl mx-auto">
            Crafting timeless wooden masterpieces with passion, tradition, and precision.
          </p>
        </motion.div>
      </section>

      {/* About Intro */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-3xl text-wood mb-6">Who We Are</h2>
          <p className="text-lg text-gray-700 leading-8">
            We are master woodworkers focused on premium craftsmanship. Our mission is to create heirloom-quality wooden pieces using sustainable materials and traditional techniques combined with modern precision.
          </p>
        </motion.div>
      </section>

      {/* Mission Cards */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Mission",
              desc: "Timeless craftsmanship with sustainable choices."
            },
            {
              title: "Process",
              desc: "Design → Material Selection → Handcrafted Finish."
            },
            {
              title: "Team",
              desc: "Skilled artisans and passionate designers."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow-lg"
            >
              <h4 className="font-semibold text-xl mb-3 text-wood">{item.title}</h4>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-3xl text-center text-wood mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              "Premium Hardwood",
              "Custom Designs",
              "Handcrafted Quality",
              "Safe Delivery"
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-[#faf7f2] p-6 rounded-lg shadow text-center"
              >
                <h4 className="font-medium text-lg">{item}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-serif text-3xl text-center text-wood mb-12">
          Our Craftsmanship Process
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {["Design", "Wood Selection", "Crafting", "Final Finish"].map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-6 shadow rounded-xl text-center"
            >
              <div className="text-3xl font-bold text-wood mb-4">0{index + 1}</div>
              <h4 className="font-semibold">{step}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-wood text-white py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["15+", "Years Experience"],
            ["500+", "Projects Completed"],
            ["200+", "Happy Clients"],
            ["50+", "Expert Craftsmen"]
          ].map(([num, label], index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-bold">{num}</h3>
              <p>{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-serif text-wood mb-4">
            Let’s Build Something Beautiful
          </h2>
          <p className="text-gray-600 mb-8">
            Bring your dream wooden design to life with our craftsmanship.
          </p>
          <button className="bg-wood text-white px-8 py-3 rounded-lg hover:scale-105 duration-300">
            Contact Us
          </button>
        </motion.div>
      </section>
    </main>
  )
}