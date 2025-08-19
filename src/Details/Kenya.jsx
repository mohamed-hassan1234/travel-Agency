import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Kenya = () => {
  const [selectedAttraction, setSelectedAttraction] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    date: '',
    people: 1
  });

  // Kenya tourism data
  const attractions = [
    {
      id: 1,
      name: "Maasai Mara National ",
      description: "Witness the Great Migration, one of nature's most spectacular events.",
      image: "https://images.unsplash.com/photo-1596713102433-04140aa4c5e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 1200,
      duration: "5 days/4 nights",
      highlights: ["Great Migration viewing", "Big Five safari", "Maasai cultural experience", "Hot air balloon safari"]
    },
    {
      id: 2,
      name: "Amboseli National Park",
      description: "Famous for its large elephant herds and views of Mount Kilimanjaro, Africa's highest peak.",
      image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 950,
      duration: "4 days/3 nights",
      highlights: ["Elephant sightings", "Mount Kilimanjaro views", "Bird watching", "Maasai culture"]
    },
    {
      id: 3,
      name: "Diani Beach",
      description: "Relax on pristine white sand beaches and enjoy water sports in the crystal-clear Indian Ocean.",
      image: "https://images.unsplash.com/photo-1589502308879-4c3254aeb0ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 700,
      duration: "3 days/2 nights",
      highlights: ["White sand beaches", "Snorkeling & diving", "Dhow cruises", "Seafood cuisine"]
    },
    {
      id: 4,
      name: "Mount Kenya Trek",
      description: "Challenge yourself with a trek up Africa's second-highest mountain through diverse ecological zones.",
      image: "https://images.unsplash.com/photo-1581508184864-2e6a0e0e49ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 850,
      duration: "6 days/5 nights",
      highlights: ["Mountain climbing", "Unique alpine vegetation", "Stunning summit views", "High-altitude adventure"]
    }
  ];

  const kenyaFacts = [
    { title: "Best Time to Visit", content: "June to October for wildlife viewing, January to February for beach holidays" },
    { title: "Official Languages", content: "Swahili and English" },
    { title: "Currency", content: "Kenyan Shilling (KES)" },
    { title: "Visa Requirements", content: "Most visitors require an eVisa obtained online before travel" }
  ];

  const handleAttractionSelect = (attraction) => {
    setSelectedAttraction(attraction);
  };

  const handleBookNow = () => {
    setShowBookingModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails({
      ...bookingDetails,
      [name]: value
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${bookingDetails.name}! Your booking request for ${selectedAttraction.name} has been received. We will contact you at ${bookingDetails.email} to confirm details.`);
    setShowBookingModal(false);
    setBookingDetails({
      name: '',
      email: '',
      date: '',
      people: 1
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 mt-14">
      {/* Header */}
      <header className="bg-gray-950 text-amber-400 py-6 shadow-md">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-2">Discover Kenya</h1>
          <p className="text-center text-lg text-gray-300">Experience the magic of Africa's wildlife paradise</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-green-900 via-gray-900 to-amber-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Welcome to Kenya</h2>
          <p className="text-xl max-w-3xl mx-auto mb-8 text-gray-300">
            From the vast savannahs teeming with wildlife to pristine white sand beaches and majestic mountains, 
            Kenya offers an unforgettable adventure for every traveler.
          </p>
          <button 
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300"
            onClick={() => document.getElementById('attractions').scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Safaris
          </button>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
              <h2 className="text-3xl font-bold text-amber-400 mb-6">The Jewel of East Africa</h2>
              <p className="text-lg text-gray-300 mb-4">
                Kenya is a country of dramatic extremes and classic contrasts. Deserts and alpine snows; forests and open plains; 
                the metropolis of Nairobi and colorful tribal cultures; freshwater lakes and coral reefs.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                It's the land of the Masai Mara, of wildebeest and zebras migrating in their millions, 
                of endangered species finding sanctuary, and of the proud Maasai people, who maintain their traditional pastoral way of life.
              </p>
              <p className="text-lg text-gray-300">
                Whether you're seeking wildlife adventures, beach relaxation, or cultural immersion, Kenya offers an experience like no other.
              </p>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80" 
                alt="Kenyan landscape" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Attractions Section */}
      <section id="attractions" className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Popular Kenyan Attractions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {attractions.map(attraction => (
              <div 
                key={attraction.id} 
                className="bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => handleAttractionSelect(attraction)}
              >
                <img 
                  src={attraction.image} 
                  alt={attraction.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-amber-400 mb-2">{attraction.name}</h3>
                  <p className="text-gray-300 mb-4">{attraction.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-green-400 font-bold">${attraction.price}</span>
                    <span className="text-sm text-gray-400">{attraction.duration}</span>
                  </div>
                  <Link to="/travel">
                    <button 
                      className="mt-4 w-full bg-green-700 hover:bg-green-800 text-white py-2 rounded transition duration-300"
                    >
                      Book Now
                    </button>
                  </Link>
                 
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Facts */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Kenya Travel Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {kenyaFacts.map((fact, index) => (
              <div key={index} className="bg-gray-900 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-green-400 mb-3">{fact.title}</h3>
                <p className="text-gray-300">{fact.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && selectedAttraction && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg shadow-xl max-w-md w-full overflow-hidden text-white">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-amber-400">Book {selectedAttraction.name}</h3>
                <button 
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  &times;
                </button>
              </div>
              
              <form onSubmit={handleBookingSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2" htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={bookingDetails.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-green-600"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2" htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={bookingDetails.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-green-600"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2" htmlFor="date">Preferred Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={bookingDetails.date}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-green-600"
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-300 mb-2" htmlFor="people">Number of People</label>
                  <input
                    type="number"
                    id="people"
                    name="people"
                    min="1"
                    value={bookingDetails.people}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-600 rounded-md bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-green-600"
                    required
                  />
                </div>
                
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    className="px-4 py-2 bg-gray-600 text-gray-200 rounded-md hover:bg-gray-500 transition duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-300"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-amber-400 mb-2">Discover Kenya</h3>
              <p className="text-gray-500">Your adventure of a lifetime awaits</p>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-amber-400 transition duration-300">About</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Contact</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Terms</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Privacy</a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Kenya Tourism. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Kenya;
