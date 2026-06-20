import HeroBanner from '../components/HeroBanner'
import ProductCard from '../components/ProductCard'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

export default function Home() {
  const { addToCart } = useCart()
  const featured = products.slice(0, 4)

  const categories = [
    {
      title: "Wooden Pillars",
      desc: "Handcrafted teak and rosewood pillars for premium interiors and exteriors.",
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f"
    },
    {
      title: "Premium Doors",
      desc: "Elegant wooden doors with traditional carvings and modern finishes.",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    {
      title: "Furniture Collection",
      desc: "Luxury sofas, tables, chairs, and cabinets made from solid wood.",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    {
      title: "Traditional Swings",
      desc: "Beautiful handcrafted swings for homes, gardens, and balconies.",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    }
  ]

  return (
    <main className="pb-12">

      <HeroBanner />



      {/* Best Selling */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="font-serif text-3xl text-wood mb-6">Best Selling</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={(it) => addToCart(it, 1)}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="font-serif text-3xl text-center mb-10 text-wood">
          Our Collections
        </h2>

        <div className="space-y-10">
          {categories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center bg-white shadow-lg rounded-xl overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-80 object-cover"
              />

              <div className="p-8">
                <h3 className="text-3xl font-bold text-wood mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-6">{item.desc}</p>
                <button className="bg-wood text-white px-6 py-3 rounded-lg hover:scale-105 duration-300">
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Custom Order */}
      <section className="bg-wood text-white py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto text-center px-4"
        >
          <h2 className="text-4xl font-serif mb-4">
            Need Custom Wooden Designs?
          </h2>

          <p className="mb-6 text-lg">
            We create custom pillars, doors, furniture, and swings as per your
            design and size requirements.
          </p>

          <button className="bg-white text-wood px-8 py-3 rounded-lg font-bold">
            Request Custom Order
          </button>
        </motion.div>
      </section>

      {/* Video Gallery Section */}
      <section className="py-16 bg-[#f8f5f0]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4"
        >
          <h2 className="text-3xl md:text-4xl text-center font-serif text-wood mb-4">
            Our Craftsmanship in Action
          </h2>

          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Watch how Al Azish Timbers transforms premium Chettinad wood into
            luxury furniture, doors, pillars, and swings.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "https://player.vimeo.com/external/434045526.sd.mp4?s=9e3a2d",
              "https://player.vimeo.com/external/371433846.sd.mp4?s=236c",
              "https://player.vimeo.com/external/403940808.sd.mp4?s=abc12",
              "https://player.vimeo.com/external/449626526.sd.mp4?s=xyz45",
            ].map((video, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="rounded-2xl overflow-hidden shadow-xl bg-black"
              >
                <video
                  className="w-full h-[250px] md:h-[320px] object-cover"
                  controls
                  muted
                  loop
                >
                  <source src={video} type="video/mp4" />
                </video>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-center text-3xl font-serif mb-12 text-wood">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div whileHover={{ scale: 1.05 }} className="p-6 shadow rounded-lg">
            <h3 className="text-xl font-bold mb-2">Premium Quality</h3>
            <p>Made from authentic Chettinad teak, rosewood, and hardwood.</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="p-6 shadow rounded-lg">
            <h3 className="text-xl font-bold mb-2">Since 1990 Experience</h3>
            <p>Over 30+ years of craftsmanship and traditional woodworking.</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="p-6 shadow rounded-lg">
            <h3 className="text-xl font-bold mb-2">Worldwide Delivery</h3>
            <p>We deliver handcrafted wooden products across the world 🚚🌏</p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}