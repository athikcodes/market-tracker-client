import { motion } from "framer-motion";
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="bg-[#1c1c1c] text-white py-10 px-6   "
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 ">
        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-green-400 mb-2">🥦 Kachabazar</h2>
          <p className="text-gray-300 text-sm">
            Get real-time prices from your local markets. Plan your shopping with confidence and save more.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-2 text-green-400">Quick Links</h3>
          <ul className="space-y-1 text-gray-300 text-sm">
            <li><NavLink to="/" className="hover:text-green-300 p-0.5">Home</NavLink></li>
            <li><NavLink to="/all-products" className="hover:text-green-300">All Products</NavLink></li>
            <li><NavLink to="/offers" className="hover:text-green-300">Offers</NavLink></li>
            <li><NavLink to="/login" className="hover:text-green-300">Login</NavLink></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-2 text-green-400">Contact</h3>
          <ul className="text-gray-300 text-sm space-y-1">
            <li className="flex items-center gap-2">
              <FaEnvelope /> support@kachabazar.com
            </li>
            <li className="flex items-center gap-2">
              <FaPhone /> +8801XXX-XXXXXX
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold mb-2 text-green-400">Follow Us</h3>
          <div className="flex gap-4 text-xl text-gray-300">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t pt-6 border-gray-700">
        © {new Date().getFullYear()} Kachabazar. All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
