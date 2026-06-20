import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-wood text-cream">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl mb-4">Al Azish Timbers
</h3>
            <p className="text-sm text-cream/80 leading-6">
              Crafting timeless wooden masterpieces with premium quality,
              handcrafted precision, and elegant design.
            </p>

            <div className="flex gap-4 mt-6">
              {/* Facebook */}
              <svg
                className="w-5 h-5 cursor-pointer hover:text-gold"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
              </svg>

              {/* Instagram */}
              <svg
                className="w-5 h-5 cursor-pointer hover:text-gold"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 4.8A5.2 5.2 0 1 1 6.8 12 5.2 5.2 0 0 1 12 6.8zm0 8.5a3.3 3.3 0 1 0-3.3-3.3 3.3 3.3 0 0 0 3.3 3.3zm5.4-9.2a1.2 1.2 0 1 0 1.2 1.2 1.2 1.2 0 0 0-1.2-1.2z" />
              </svg>

              {/* Twitter */}
              <svg
                className="w-5 h-5 cursor-pointer hover:text-gold"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22 5.8c-.8.4-1.6.6-2.5.8.9-.5 1.5-1.3 1.8-2.3-.8.5-1.8.9-2.8 1.1A4.3 4.3 0 0 0 11 8.3c0 .3 0 .7.1 1A12.2 12.2 0 0 1 3 5.1a4.3 4.3 0 0 0 1.3 5.8c-.7 0-1.3-.2-1.9-.5 0 2.1 1.5 4 3.5 4.4-.4.1-.8.2-1.3.2-.3 0-.6 0-.8-.1a4.3 4.3 0 0 0 4 3A8.7 8.7 0 0 1 2 19.5 12.3 12.3 0 0 0 8.6 21c7.9 0 12.2-6.5 12.2-12.2v-.6c.8-.5 1.5-1.2 2-2z" />
              </svg>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm text-cream/80">
              <Link to="/" className="block hover:text-gold">Home</Link>
              <Link to="/about" className="block hover:text-gold">About</Link>
              <Link to="/products" className="block hover:text-gold">Products</Link>
              <Link to="/contact" className="block hover:text-gold">Contact</Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Categories</h4>
            <div className="space-y-2 text-sm text-cream/80">
              <p className="hover:text-gold cursor-pointer">Wooden Doors</p>
              <p className="hover:text-gold cursor-pointer">Pillars</p>
              <p className="hover:text-gold cursor-pointer">Furniture</p>
              <p className="hover:text-gold cursor-pointer">Swings</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>

            <div className="space-y-4 text-sm text-cream/80">
              <div className="flex items-center gap-2">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.3 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V21c0 .6-.4 1-1 1C10.3 22 2 13.7 2 3c0-.6.4-1 1-1h4.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.3 1l-2.2 2.2z"/>
                </svg>
                <span>+1 555 123 456</span>
              </div>

              <div className="flex items-center gap-2">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/>
                </svg>
                <span>hello@woodencraft.com</span>
              </div>

              <div className="flex items-start gap-2">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/>
                </svg>
                <span>Wood Street, Craft City</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 border-t border-cream/20 pt-8">
          <h4 className="text-lg font-semibold mb-4">Subscribe Newsletter</h4>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg w-full md:w-[350px] text-black outline-none"
            />

            <button className="bg-gold text-wood px-6 py-3 rounded-lg font-semibold hover:opacity-90">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-cream/20 pt-6 text-center text-sm text-cream/70">
          © {new Date().getFullYear()} WoodenCraft. All rights reserved.
        </div>
      </div>
    </footer>
  )
}