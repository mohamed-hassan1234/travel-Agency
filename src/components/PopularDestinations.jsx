import React from "react";
import { Link } from "react-router-dom";

const PopularDestinations = () => {
  return (
    <section className="bg-gray-900 py-12">
      <div className="text-center text-3xl font-bold text-white mb-10">
        Popular Destinations in Africa
      </div>

      <div className="max-w-7xl mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Box 1 */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col animate-slide-up
                        hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <img
            src="https://images.unsplash.com/photo-1609987815231-96736a5f1e7d?auto=format&fit=crop&w=600&q=80"
            alt="Egypt"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 flex flex-col flex-1 justify-between">
            <h2 className="text-xl font-semibold text-white mb-2">Egypt - Cairo</h2>
            <p className="text-gray-300 mb-4">$1,500</p>
            <Link to="/travel">
              <button className="mt-auto bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition">
                Book Ticket
              </button>
            </Link>
          </div>
        </div>

        {/* Box 2 */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col animate-slide-up delay-100
                        hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <img
            src="https://images.unsplash.com/photo-1590470314435-3302a3e19d3f?auto=format&fit=crop&w=600&q=80"
            alt="South Africa"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 flex flex-col flex-1 justify-between">
            <h2 className="text-xl font-semibold text-white mb-2">South Africa - Pretoria</h2>
            <p className="text-gray-300 mb-4">$1,800</p>
            <Link to="/travel">
              <button className="mt-auto bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition">
                Book Ticket
              </button>
            </Link>
          </div>
        </div>

        {/* Box 3 */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col animate-slide-up delay-200
                        hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <img
            src="https://images.unsplash.com/photo-1576649072585-d582ca127a53?auto=format&fit=crop&w=600&q=80"
            alt="Kenya"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 flex flex-col flex-1 justify-between">
            <h2 className="text-xl font-semibold text-white mb-2">Kenya - Nairobi</h2>
            <p className="text-gray-300 mb-4">$1,700</p>
            <Link to="/travel">
              <button className="mt-auto bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition">
                Book Ticket
              </button>
            </Link>
          </div>
        </div>

        {/* Box 4 */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col animate-slide-up delay-300
                        hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <img
            src="https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=600&q=80"
            alt="Morocco"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 flex flex-col flex-1 justify-between">
            <h2 className="text-xl font-semibold text-white mb-2">Morocco - Rabat</h2>
            <p className="text-gray-300 mb-4">$1,600</p>
            <Link to="/travel">
              <button className="mt-auto bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition">
                Book Ticket
              </button>
            </Link>
          </div>
        </div>

        {/* Box 5 */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col animate-slide-up delay-400
                        hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <img
            src="https://images.unsplash.com/photo-1579722821454-b06a8b3c9d2f?auto=format&fit=crop&w=600&q=80"
            alt="Nigeria"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 flex flex-col flex-1 justify-between">
            <h2 className="text-xl font-semibold text-white mb-2">Nigeria - Abuja</h2>
            <p className="text-gray-300 mb-4">$1,400</p>
            <Link to="/travel">
              <button className="mt-auto bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition">
                Book Ticket
              </button>
            </Link>
          </div>
        </div>

        {/* Box 6 */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col animate-slide-up delay-500
                        hover:scale-105 hover:-translate-y-2 transition-all duration-300">
          <img
            src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=600&q=80"
            alt="Ghana"
            className="w-full h-48 object-cover"
          />
          <div className="p-4 flex flex-col flex-1 justify-between">
            <h2 className="text-xl font-semibold text-white mb-2">Ghana - Accra</h2>
            <p className="text-gray-300 mb-4">$1,300</p>
            <Link to="/travel">
              <button className="mt-auto bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition">
                Book Ticket
              </button>
            </Link>
          </div>
        </div>
      </div>

      <Link to="/ticket">
        <div className="flex justify-end mt-10 px-4 sm:px-6 lg:px-8">
          <button className="text-lg font-bold bg-white px-6 py-3 rounded-lg hover:bg-gray-200 transition">
            View All Tickets
          </button>
        </div>
      </Link>
    </section>
  );
};

export default PopularDestinations;
