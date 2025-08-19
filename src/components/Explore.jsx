import React from "react";
import { motion } from "framer-motion";

const Explore = () => {
  return (
    <div className="h-screen w-full bg-gray-950 flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-black to-indigo-900/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />

      {/* Welcome Text */}
      <motion.div
        className="relative text-center px-6"
        initial={{ scale: 0.5, opacity: 0, y: 100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 80,
          damping: 20,
          duration: 2,
        }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg">
          Welcome, Dear Customer ✨
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-300">
          We are waiting for you to explore the best experiences in the world 🌍
        </p>
      </motion.div>

      {/* Floating Particles */}
      <motion.div
        className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black via-transparent"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
      />
    </div>
  );
};

export default Explore;
