import React, { useState } from 'react';
import { FaSearch, FaStar, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaUser, FaCalendarAlt, FaCreditCard, FaLock } from 'react-icons/fa';

const Hotel = () => {
  // State for search filters
  const [searchParams, setSearchParams] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });
  
  // State for booking modal
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  
  // Sample hotel data
  const hotels = [
    {
      id: 1,
      name: "Grand Luxury Resort",
      location: "Bali, Indonesia",
      price: 299,
      rating: 4.8,
      reviews: 1247,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant"],
      beds: 1,
      baths: 1,
      size: 450
    },
    {
      id: 2,
      name: "Oceanview Paradise",
      location: "Santorini, Greece",
      price: 425,
      rating: 4.9,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      amenities: ["Ocean View", "Breakfast Included", "Free WiFi", "Parking"],
      beds: 2,
      baths: 2,
      size: 620
    },
    {
      id: 3,
      name: "Mountain Retreat",
      location: "Swiss Alps, Switzerland",
      price: 350,
      rating: 4.7,
      reviews: 653,
      image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      amenities: ["Mountain View", "Fireplace", "Ski Access", "Hot Tub"],
      beds: 3,
      baths: 2,
      size: 850
    },
    {
      id: 4,
      name: "Urban Luxury Suites",
      location: "New York, USA",
      price: 575,
      rating: 4.6,
      reviews: 1204,
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      amenities: ["City View", "Gym Access", "Concierge", "Room Service"],
      beds: 1,
      baths: 1,
      size: 550
    },
    {
      id: 5,
      name: "Desert Oasis Resort",
      location: "Dubai, UAE",
      price: 680,
      rating: 4.9,
      reviews: 978,
      image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      amenities: ["Private Pool", "Butler Service", "Spa", "Fine Dining"],
      beds: 2,
      baths: 2,
      size: 920
    },
    {
      id: 6,
      name: "Historic Castle Hotel",
      location: "Edinburgh, Scotland",
      price: 380,
      rating: 4.5,
      reviews: 542,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      amenities: ["Historic Building", "Library", "Wine Cellar", "Garden"],
      beds: 4,
      baths: 3,
      size: 1200
    }
  ];

  // Handle search input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams({
      ...searchParams,
      [name]: value
    });
  };

  // Handle hotel selection for booking
  const handleBookNow = (hotel) => {
    setSelectedHotel(hotel);
    setShowBookingModal(true);
  };

  // Handle booking submission
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Booking confirmed for ${selectedHotel.name}!`);
    setShowBookingModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 py-4 px-6 flex justify-between items-center">
        <div className="flex items-center">
          <div className="bg-blue-500 w-10 h-10 rounded-lg flex items-center justify-center mr-3">
            <FaBed className="text-white text-xl" />
          </div>
          <h1 className="text-2xl font-bold">LuxuryStays</h1>
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="hover:text-blue-400 transition">Home</a>
          <a href="#" className="hover:text-blue-400 transition">Destinations</a>
          <a href="#" className="hover:text-blue-400 transition">Deals</a>
          <a href="#" className="hover:text-blue-400 transition">Contact</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">Sign In</button>
          <button className="md:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Hero Section with Search */}
      <div className="relative py-16 px-6 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Find Your Perfect Stay</h2>
          <p className="text-xl text-gray-300 mb-10">Discover luxury accommodations around the world</p>
          
          {/* Search Box */}
          <div className="bg-gray-800 rounded-xl p-6 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaMapMarkerAlt className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="location"
                  value={searchParams.location}
                  onChange={handleInputChange}
                  className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-3"
                  placeholder="Where to?"
                />
              </div>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaCalendarAlt className="text-gray-400" />
                </div>
                <input
                  type="date"
                  name="checkIn"
                  value={searchParams.checkIn}
                  onChange={handleInputChange}
                  className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-3"
                  placeholder="Check-in"
                />
              </div>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaCalendarAlt className="text-gray-400" />
                </div>
                <input
                  type="date"
                  name="checkOut"
                  value={searchParams.checkOut}
                  onChange={handleInputChange}
                  className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-3"
                  placeholder="Check-out"
                />
              </div>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <select
                  name="guests"
                  value={searchParams.guests}
                  onChange={handleInputChange}
                  className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-3"
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition flex items-center justify-center">
              <FaSearch className="mr-2" />
              Search Hotels
            </button>
          </div>
        </div>
      </div>

      {/* Hotel Listings */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold mb-8">Featured Hotels</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map(hotel => (
            <div key={hotel.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transform transition duration-300 hover:scale-105">
              <div className="relative">
                <img src={hotel.image} alt={hotel.name} className="w-full h-56 object-cover" />
                <div className="absolute top-4 right-4 bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full flex items-center">
                  <FaStar className="mr-1" /> {hotel.rating}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{hotel.name}</h3>
                    <p className="text-gray-400 flex items-center">
                      <FaMapMarkerAlt className="mr-2" /> {hotel.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-400">${hotel.price}<span className="text-sm text-gray-400">/night</span></p>
                  </div>
                </div>
                
                <div className="flex justify-between text-gray-400 mb-4">
                  <div className="flex items-center">
                    <FaBed className="mr-2" /> {hotel.beds} bed{hotel.beds > 1 ? 's' : ''}
                  </div>
                  <div className="flex items-center">
                    <FaBath className="mr-2" /> {hotel.baths} bath{hotel.baths > 1 ? 's' : ''}
                  </div>
                  <div className="flex items-center">
                    <FaRulerCombined className="mr-2" /> {hotel.size} sq ft
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {hotel.amenities.slice(0, 3).map((amenity, index) => (
                    <span key={index} className="bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                      {amenity}
                    </span>
                  ))}
                  {hotel.amenities.length > 3 && (
                    <span className="bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                      +{hotel.amenities.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex justify-between items-center">
                  <p className="text-gray-400 text-sm">{hotel.reviews} reviews</p>
                  <button 
                    onClick={() => handleBookNow(hotel)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedHotel && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-700">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Complete Your Booking</h3>
                <button 
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                <img src={selectedHotel.image} alt={selectedHotel.name} className="w-full md:w-1/2 rounded-lg" />
                <div>
                  <h4 className="text-xl font-bold mb-2">{selectedHotel.name}</h4>
                  <p className="text-gray-400 mb-4">{selectedHotel.location}</p>
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full flex items-center mr-3">
                      <FaStar className="mr-1" /> {selectedHotel.rating}
                    </div>
                    <span className="text-gray-400">{selectedHotel.reviews} reviews</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-400">${selectedHotel.price}<span className="text-sm text-gray-400">/night</span></p>
                </div>
              </div>
              
              <form onSubmit={handleBookingSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-gray-400 mb-2">Check-in</label>
                    <input
                      type="date"
                      className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Check-out</label>
                    <input
                      type="date"
                      className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Guests</label>
                    <select className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3">
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Room Type</label>
                    <select className="bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3">
                      <option>Standard Room</option>
                      <option>Deluxe Room</option>
                      <option>Suite</option>
                      <option>Presidential Suite</option>
                    </select>
                  </div>
                </div>
                
                <div className="bg-gray-700 p-4 rounded-lg mb-6">
                  <h4 className="font-bold mb-3">Payment Details</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-400 mb-2">Card Number</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FaCreditCard className="text-gray-400" />
                        </div>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="bg-gray-600 border border-gray-500 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-3"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 mb-2">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="bg-gray-600 border border-gray-500 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 mb-2">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="bg-gray-600 border border-gray-500 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-gray-400 mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="bg-gray-600 border border-gray-500 text-white rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center mb-6">
                  <FaLock className="text-blue-400 mr-2" />
                  <span className="text-sm text-gray-400">Your payment is secure and encrypted</span>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition"
                >
                  Confirm Booking - ${selectedHotel.price * 3} for 3 nights
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 py-12 px-6 mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-blue-500 w-8 h-8 rounded-lg flex items-center justify-center mr-3">
                <FaBed className="text-white text-lg" />
              </div>
              <h3 className="text-xl font-bold">websiteName</h3>
            </div>
            <p className="text-gray-400">Find your perfect luxury accommodation around the world.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Contact  Us</a></li>
        
            </ul>
          </div>
          
          
          
          <div>
            <h4 className="text-lg font-bold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe to receive special offers</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-gray-700 text-white rounded-l-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-r-lg transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© 2025 websitename. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Hotel;