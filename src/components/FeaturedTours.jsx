import React from "react";
import { Link } from "react-router-dom";

const FeaturedTours = () => {
  return (
    <div className="bg-gray-900 text-white py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">🌍 Featured East Africa Tours</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Tour 1 - Kenya Safari */}
        <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300">
          <img
            src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=600&q=80"
            alt="Kenya Safari"
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold mb-2">Kenya Safari</h3>
            <p className="text-gray-400 mb-3">
              Explore Maasai Mara and witness the Great Migration.
            </p>
            <p className="text-yellow-400 font-bold mb-4">Price: $1,200</p>
          <Link to="/kenya">
            <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              See Details
            </button>
          </Link>
          </div>
        </div>

        {/* Tour 2 - Ethiopia Lalibela */}
        <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300">
          <img
            src="https://images.unsplash.com/photo-1600743168893-b6cbb7d0e6f7?auto=format&fit=crop&w=600&q=80"
            alt="Ethiopia Lalibela"
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold mb-2">Lalibela, Ethiopia</h3>
            <p className="text-gray-400 mb-3">
              Discover the rock-hewn churches and ancient history of Lalibela.
            </p>
            <p className="text-yellow-400 font-bold mb-4">Price: $950</p>
            <Link to="/ethiopia">
              <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                See Details
              </button>
            </Link>
          </div>
        </div>

        {/* Tour 3 - Zanzibar Beaches */}
        <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300">
          <img
            src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=600&q=80"
            alt="Zanzibar Beaches"
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold mb-2">Zanzibar Beaches</h3>
            <p className="text-gray-400 mb-3">
              Relax on turquoise beaches and explore Stone Town’s culture.
            </p>
            <p className="text-yellow-400 font-bold mb-4">Price: $1,100</p>
            <Link to="/zanzibar">
              <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                See Details
              </button>
            </Link>
          </div>
        </div>

        {/* Tour 4 - Uganda Gorilla Trek */}
        <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300">
          <img
            src="https://images.unsplash.com/photo-1572851560640-d01e0b6a0b61?auto=format&fit=crop&w=600&q=80"
            alt="Uganda Gorilla Trek"
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold mb-2">Uganda Gorilla Trek</h3>
            <p className="text-gray-400 mb-3">
              Trek into Bwindi Forest to see rare mountain gorillas up close.
            </p>
            <p className="text-yellow-400 font-bold mb-4">Price: $1,500</p>
            <Link to="/uganda">
              <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                See Details
              </button>
            </Link>
          </div>
        </div>

        {/* Tour 5 - Djibouti Diving */}
        <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300">
          <img
            src="https://images.unsplash.com/photo-1549887534-4c8d57f0b3a0?auto=format&fit=crop&w=600&q=80"
            alt="Djibouti Diving"
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold mb-2">Djibouti Diving</h3>
            <p className="text-gray-400 mb-3">
              Dive into the Red Sea and explore colorful marine life.
            </p>
            <p className="text-yellow-400 font-bold mb-4">Price: $800</p>
            <Link to="/djibouti">
              <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                See Details
              </button>
            </Link>
          </div>
        </div>

        {/* Tour 6 - Somali Coast Adventure */}
        <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition transform duration-300">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
            alt="Somali Coast"
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold mb-2">Somali Coast</h3>
            <p className="text-gray-400 mb-3">
              Discover untouched beaches and Somali cultural heritage.
            </p>
            <p className="text-yellow-400 font-bold mb-4">Price: $1,050</p>
            <Link to="/somalia">
              <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                See Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedTours;
