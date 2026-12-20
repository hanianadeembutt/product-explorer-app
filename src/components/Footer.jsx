import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#241916] text-white px-6 md:px-16 pt-14 pb-6">

      {/* Footer Main Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-serif tracking-[4px]">
            ÉLORA
          </h2>

          <p className="text-xs tracking-[5px] text-[#d7aa99] mt-1">
            BEAUTY
          </p>

          <p className="text-gray-400 text-sm leading-7 mt-5">
            Discover your beauty with our exclusive
            collection of makeup essentials.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif text-xl mb-5">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>

            <Link to="/products" className="hover:text-white transition">
              Shop
            </Link>

            <Link to="/cart" className="hover:text-white transition">
              Shopping Bag
            </Link>
          </div>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="font-serif text-xl mb-5">
            Customer Care
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <a href="mailto:hello@elorabeauty.com" className="hover:text-white transition">
              Contact Us
            </a>

            <p>Shipping Information</p>
            <p>Return Policy</p>
            <p>FAQs</p>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-serif text-xl mb-5">
            Follow Us
          </h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Instagram
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Facebook
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Pinterest
            </a>
          </div>
        </div>

      </div>

      {/* Newsletter Section */}
      <div className="border-t border-[#57413a] mt-12 pt-8 text-center">
        <h3 className="font-serif text-2xl">
          Stay in Touch
        </h3>

        <p className="text-gray-400 text-sm mt-3">
          Discover beauty updates and explore our latest collection.
        </p>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#57413a] mt-8 pt-6 text-center">
        <p className="text-xs text-gray-400">
          © 2026 ÉLORA BEAUTY. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;