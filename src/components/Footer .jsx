import { motion } from "framer-motion";
import { Mail, Facebook, Twitter, Instagram, Linkedin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <motion.footer
      initial={{ y: 200, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 4, ease: "easeOut" }}
      className="bg-gray-900 text-white py-8 "
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 text-center md:text-left">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold mb-3">🌍 TravelVibes</h2>
          <p className="text-gray-400 text-sm">
            Explore the world, share your stories, and connect with travelers.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <Link to="/about"><li className="hover:text-white">About Us</li></Link>
            <Link to="/"><li className="hover:text-white">Our Page</li></Link>
            <Link to="/contact"><li className="hover:text-white">Contact</li></Link>
            <Link to="/hotel"><li className="hover:text-white">Hotel</li></Link>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect with Us</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="mailto:example@email.com" className="p-2 bg-gray-800 rounded-full hover:bg-gray-700">
              <Mail size={20} />
            </a>
            <a href="https://wa.me/+2520619821666" className="p-2 bg-gray-800 rounded-full hover:bg-green-600">
              <Phone size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-sky-500">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-500">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom note */}
      <div className="text-center text-gray-500 text-sm mt-6 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} TravelVibes. All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
