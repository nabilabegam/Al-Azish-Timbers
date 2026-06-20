import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

const slides = [
  {
    image:
      'https://images.unsplash.com/photo-1509223197845-458d87318791?w=1500&q=80&auto=format&fit=crop',
    title: 'Crafting Timeless Wooden Masterpieces',
    desc: 'Handcrafted furniture and bespoke woodwork — made to last generations.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1500&q=80&auto=format&fit=crop',
    title: 'Luxury Wooden Furniture',
    desc: 'Premium wooden sofas, tables, and cabinets crafted with perfection.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1500&q=80&auto=format&fit=crop',
    title: 'Custom Doors, Pillars & Swings',
    desc: 'Traditional carvings and modern design tailored to your space.',
  },
]

export default function HeroBanner() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image()
      img.src = slide.image
    })
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-[90vh] overflow-hidden bg-black">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(78,52,46,0.5), rgba(78,52,46,0.5)), url(${slide.image})`,
          }}
          initial={{ opacity: index === 0 ? 1 : 0 }}
          animate={{
            opacity: current === index ? 1 : 0,
            scale: current === index ? 1 : 1.05,
          }}
          transition={{ duration: 1 }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <motion.h1
          key={slides[current].title}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-serif text-cream"
        >
          {slides[current].title}
        </motion.h1>

        <motion.p
          key={slides[current].desc}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-4 text-cream/90 max-w-2xl mx-auto"
        >
          {slides[current].desc}
        </motion.p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/products"
            className="bg-gold text-wood px-6 py-3 rounded-md font-semibold hover:scale-105 duration-300"
          >
            Shop Now
          </Link>

          <Link
            to="/custom"
            className="border border-cream text-cream px-6 py-3 rounded-md hover:bg-white hover:text-wood duration-300"
          >
            Custom Order
          </Link>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index ? 'bg-gold scale-125' : 'bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}