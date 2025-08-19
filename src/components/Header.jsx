import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import imageone from "../images/safar.png"; // ✅ Logo image

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex justify-between items-center px-6 py-4">
        {/* ✅ Logo */}
        <Link to="/" className="flex items-center gap-3">
  <img
    src={imageone}
    alt="Safar Logo"
    className="h-12 w-12 object-cover rounded-full shadow-md border border-gray-300"
  />
  <span className="text-2xl font-bold text-green-600">Safar Plus</span>
</Link>


        {/* ✅ Desktop Menu */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link to="/about">
          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>
          </Link>
          <Link to="/hotel" className="hover:text-blue-600 transition">
            Hotels
          </Link>
          <Link to="/contact" href="#contact" className="hover:text-blue-600 transition">
            Contact Us
          </Link>
        </nav>

        {/* ✅ Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ✅ Mobile Menu with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed top-0 left-0 h-full w-2/3 bg-gray-900 text-white shadow-lg flex flex-col items-center justify-center gap-10 text-lg font-medium md:hidden"
          >
            <Link
              to="/"
              onClick={toggleMenu}
              className="hover:text-blue-400 transition"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={toggleMenu}
              className="hover:text-blue-400 transition"
            >
              About
            </Link>
            <Link
              to="/hotel"
              onClick={toggleMenu}
              className="hover:text-blue-400 transition"
            >
              Hotels
            </Link>
            <Link
              to="/contact"
              onClick={toggleMenu}
              className="hover:text-blue-400 transition"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
