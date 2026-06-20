import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <main className="bg-[#faf7f2] min-h-screen">

      {/* Hero */}
      <section
        className="relative h-[45vh] bg-cover bg-center flex items-center justify-center"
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
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Contact Us
          </h1>
          <p className="text-white/90 max-w-2xl">
            Let’s discuss your custom wooden furniture and design needs.
          </p>
        </motion.div>
      </section>

      {/* Contact Info */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { title: "Phone", value: "+1 555 123 456" },
            { title: "Email", value: "hello@woodencraft.com" },
            { title: "Address", value: "Wood Street, Craft City" }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl shadow-lg text-center"
            >
              <h3 className="text-xl font-semibold text-wood mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Form + Info */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-xl shadow-lg space-y-4"
          >
            <h2 className="text-2xl font-serif text-wood mb-4">Send Message</h2>

            <input
              placeholder="Name"
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-wood"
            />

            <input
              placeholder="Email"
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-wood"
            />

            <input
              placeholder="Phone"
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-wood"
            />

            <textarea
              placeholder="Message"
              rows="5"
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-wood"
            ></textarea>

            <button className="bg-wood text-white px-6 py-3 rounded-lg hover:scale-105 duration-300">
              Send Message
            </button>
          </motion.form>

          {/* Business Hours */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-xl shadow-lg"
          >
            <h2 className="text-2xl font-serif text-wood mb-6">Business Hours</h2>

            <div className="space-y-3 text-gray-600">
              <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
              <p>Saturday: 10:00 AM - 5:00 PM</p>
              <p>Sunday: Closed</p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold text-wood mb-3">
                Why Contact Us?
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>✔ Custom Wooden Designs</li>
                <li>✔ Furniture Consultation</li>
                <li>✔ Bulk Orders</li>
                <li>✔ Delivery Support</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 px-4 max-w-6xl mx-auto">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
  <h3 className="text-2xl font-bold text-wood">
    Al-Azish Timbers & Wood Works
  </h3>
  <p className="text-gray-600 mt-2">
    Near Athangudi Road, Konapattu, Tamil Nadu
  </p>
  <p className="mt-2">📞 +91 XXXXX XXXXX</p>
</div>
          <iframe
            title="Location"
            className="w-full h-[400px]"
            src="https://maps.google.com/maps?q=10.1550821,78.7264468&z=15&output=embed"
            loading="lazy"
          />
        </div>
      </section>
    </main>
  )
}