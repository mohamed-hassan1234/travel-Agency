import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Zanzibar = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    date: '',
    people: 1,
    message: ''
  });
  const [activeTab, setActiveTab] = useState('beaches');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Zanzibar tourism data
  const packages = [
    {
      id: 1,
      name: "Zanzibar Beach Paradise",
      description: "Relax on pristine white sand beaches with turquoise waters, enjoy water sports, and experience world-class resorts.",
      image: "https://images.unsplash.com/photo-1561503972-83c715a3c8c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 1100,
      duration: "6 days/5 nights",
      highlights: ["Nungwi Beach relaxation", "Snorkeling at Mnemba Atoll", "Sunset dhow cruise", "Spa treatments", "All-inclusive resort"]
    },
    {
      id: 2,
      name: "Stone Town Cultural Experience",
      description: "Explore the historical heart of Zanzibar with its winding alleys, bustling markets, and rich cultural heritage.",
      image: "https://images.unsplash.com/photo-1570613556588-2c6c86e83d3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 850,
      duration: "4 days/3 nights",
      highlights: ["Historical Stone Town tour", "Visit to Freddie Mercury's house", "Spice market experience", "Traditional Swahili dinner", "Old Fort visit"]
    },
    {
      id: 3,
      name: "Spice Island Adventure",
      description: "Discover why Zanzibar is called the Spice Island with tours of plantations and authentic cooking experiences.",
      image: "https://images.unsplash.com/photo-1589502308879-4c3254aeb0ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 950,
      duration: "5 days/4 nights",
      highlights: ["Spice farm tour", "Cooking class with local chef", "Market visits", "Spice tasting session", "Traditional medicine demonstration"]
    },
    {
      id: 4,
      name: "Luxury Island Escape",
      description: "Indulge in ultimate luxury with private villas, personalized service, and exclusive experiences.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 1800,
      duration: "7 days/6 nights",
      highlights: ["Private beach villa", "Personal butler service", "Gourmet dining", "Private boat excursions", "Luxury spa treatments"]
    }
  ];

  const attractions = [
    {
      name: "Prison Island",
      description: "Visit this historical island with giant tortoises and beautiful coral reefs perfect for snorkeling."
    },
    {
      name: "Jozani Forest",
      description: "Explore the only national park in Zanzibar, home to the rare Red Colobus monkeys."
    },
    {
      name: "Forodhani Gardens Night Market",
      description: "Experience Zanzibar's famous night food market with delicious local seafood and snacks."
    },
    {
      name: "Kendwa Beach",
      description: "Enjoy one of Zanzibar's most beautiful beaches with powdery white sand and clear blue waters."
    }
  ];

  const travelInfo = [
    { title: "Best Time to Visit", content: "June to October (dry season) or December to February. Avoid long rains in April-May." },
    { title: "Visa Requirements", content: "Most visitors require a Tanzanian visa. Check requirements based on your nationality." },
    { title: "Currency", content: "Tanzanian Shilling (TZS). USD widely accepted. ATMs available in Stone Town." },
    { title: "Health Considerations", content: "Malaria prophylaxis recommended. Drink bottled water. Sun protection essential." }
  ];

  const imageSlides = [
    "https://images.unsplash.com/photo-1561503972-83c715a3c8c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1570613556588-2c6c86e83d3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1589502308879-4c3254aeb0ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80"
  ];

  // Auto-rotate images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === imageSlides.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [imageSlides.length]);

  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg);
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
    alert(`Thank you ${bookingDetails.name}! Your booking request for ${selectedPackage.name} has been received. We will contact you at ${bookingDetails.email} to confirm details.`);
    setShowBookingModal(false);
    setBookingDetails({
      name: '',
      email: '',
      date: '',
      people: 1,
      message: ''
    });
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === imageSlides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? imageSlides.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 mt-14">
      {/* Header */}
      <header className="bg-blue-900 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Zanzibar</h1>
          <p className="text-xl md:text-2xl text-blue-200">The Spice Island Paradise</p>
        </div>
      </header>

      {/* Hero Image Slider */}
      <section className="relative h-96 md:h-screen/2">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img 
          src={imageSlides[currentImageIndex]} 
          alt="Zanzibar" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Tropical Paradise Awaits</h2>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              White sand beaches, turquoise waters, and rich cultural heritage in the heart of the Indian Ocean
            </p>
            <button 
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 shadow-lg"
              onClick={() => document.getElementById('packages').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Packages
            </button>
          </div>
        </div>
        
        {/* Slider Controls */}
        <button 
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
          onClick={prevImage}
        >
          &lt;
        </button>
        <button 
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition"
          onClick={nextImage}
        >
          &gt;
        </button>
        
        {/* Slider Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
          {imageSlides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${currentImageIndex === index ? 'bg-amber-500' : 'bg-white'}`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-amber-400 mb-6">Welcome to Zanzibar</h2>
              <p className="text-lg text-gray-300 mb-4">
                Zanzibar is a semi-autonomous archipelago off the coast of Tanzania, renowned for its beautiful beaches, 
                rich history, and vibrant culture. The islands offer a unique blend of African, Arab, Indian, and European influences.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                The name Zanzibar evokes images of exotic spice plantations, white sandy beaches, and the historic Stone Town 
                with its narrow winding streets and bustling markets. It's a destination that appeals to beach lovers, 
                history enthusiasts, and adventure seekers alike.
              </p>
              <p className="text-lg text-gray-300">
                From swimming with dolphins to exploring the UNESCO World Heritage Site of Stone Town, from relaxing on 
                pristine beaches to diving in coral reefs teeming with marine life, Zanzibar offers an unforgettable experience.
              </p>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Zanzibar beach" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1591607388349-4bb2f3455c4c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Zanzibar spices" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1561503972-83c715a3c8c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Zanzibar dhow" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1570613556588-2c6c86e83d3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Zanzibar doors" 
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-blue-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'beaches' ? 'bg-amber-500' : 'bg-blue-700 hover:bg-blue-600'}`}
              onClick={() => setActiveTab('beaches')}
            >
              Beach Packages
            </button>
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'culture' ? 'bg-amber-500' : 'bg-blue-700 hover:bg-blue-600'}`}
              onClick={() => setActiveTab('culture')}
            >
              Culture & History
            </button>
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'practical' ? 'bg-amber-500' : 'bg-blue-700 hover:bg-blue-600'}`}
              onClick={() => setActiveTab('practical')}
            >
              Travel Info
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          {/* Beach Packages Tab */}
          {activeTab === 'beaches' && (
            <div id="packages">
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Zanzibar Beach Packages</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {packages.map(pkg => (
                  <div 
                    key={pkg.id} 
                    className="bg-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <img 
                      src={pkg.image} 
                      alt={pkg.name} 
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-amber-400 mb-2">{pkg.name}</h3>
                      <p className="text-gray-300 mb-4">{pkg.description}</p>
                      <div className="mb-4">
                        <h4 className="font-semibold text-blue-300">Highlights:</h4>
                        <ul className="list-disc list-inside text-gray-300">
                          {pkg.highlights.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div>
                          <span className="text-amber-400 font-bold text-xl">${pkg.price}</span>
                          <span className="block text-sm text-gray-400">{pkg.duration}</span>
                        </div>
                        <Link to="/travel">
                          <button 
                            className="bg-amber-500 hover:bg-amber-600 text-gray-900 py-2 px-6 rounded transition duration-300 font-semibold"
                          >
                            Book Now
                          </button>
                        </Link>
                       
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Culture Tab */}
          {activeTab === 'culture' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Zanzibar Culture & History</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {attractions.map((item, index) => (
                  <div key={index} className="bg-gray-700 p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">{item.name}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-700 p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Cultural Highlights of Zanzibar</h3>
                <p className="text-gray-300 mb-4">
                  Zanzibar's culture is a fascinating blend of African, Arab, Indian, and European influences. 
                  This is reflected in the architecture, cuisine, language, and traditions of the islands.
                </p>
                <p className="text-gray-300">
                  The Swahili culture dominates, with Kiswahili as the main language, though English is widely spoken in tourist areas. 
                  The majority of the population is Muslim, so it's important to dress modestly, especially in Stone Town and rural areas.
                </p>
              </div>
            </div>
          )}

          {/* Practical Info Tab */}
          {activeTab === 'practical' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Practical Travel Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {travelInfo.map((info, index) => (
                  <div key={index} className="bg-gray-700 p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">{info.title}</h3>
                    <p className="text-gray-300">{info.content}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-700 p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Travel Tips for Zanzibar</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>Dress modestly, especially when visiting Stone Town or rural areas (cover shoulders and knees)</li>
                  <li>Bargaining is expected in markets and with taxi drivers</li>
                  <li>Avoid public displays of affection, especially during Ramadan</li>
                  <li>Drink bottled water and be cautious with street food</li>
                  <li>Use reputable tour operators for water activities</li>
                  <li>Respect local customs and ask permission before taking photos of people</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg shadow-xl max-w-md w-full overflow-hidden border border-amber-500">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-amber-400">Book {selectedPackage.name}</h3>
                <button 
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-white text-2xl"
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
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white"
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
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white"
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
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2" htmlFor="people">Number of People</label>
                  <input
                    type="number"
                    id="people"
                    name="people"
                    min="1"
                    value={bookingDetails.people}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-gray-300 mb-2" htmlFor="message">Special Requests</label>
                  <textarea
                    id="message"
                    name="message"
                    value={bookingDetails.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 text-white"
                  ></textarea>
                </div>
                
                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-500 text-gray-900 rounded-md hover:bg-amber-600 transition duration-300 font-semibold"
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
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-amber-400 mb-2">Discover Zanzibar</h3>
              <p>Your island paradise awaits</p>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-amber-400 transition duration-300">About</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Contact</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Terms</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Privacy</a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-sm">
            <p>© {new Date().getFullYear()} Zanzibar Tourism. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Zanzibar;