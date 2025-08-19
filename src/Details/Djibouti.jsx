import React, { useState, useEffect } from 'react';

const Djibouti = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    date: '',
    people: 1,
    message: ''
  });
  const [activeTab, setActiveTab] = useState('diving');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [diveSites, setDiveSites] = useState([]);
  const [selectedDiveSite, setSelectedDiveSite] = useState(null);

  // Djibouti tourism data
  const packages = [
    {
      id: 1,
      name: "Red Sea Diving Adventure",
      description: "Explore the vibrant underwater world of the Red Sea with its spectacular coral reefs and diverse marine life.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 800,
      duration: "5 days/4 nights",
      difficulty: "Beginner to Advanced",
      highlights: ["2 dives per day", "Coral garden exploration", "Whale shark encounters (seasonal)", "Professional dive guides", "Equipment rental included"]
    },
    {
      id: 2,
      name: "Lake Assal Expedition",
      description: "Visit the lowest point in Africa and the saltiest lake outside Antarctica, with stunning salt formations.",
      image: "https://images.unsplash.com/photo-1589502308879-4c3254aeb0ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 350,
      duration: "1 day tour",
      difficulty: "Easy",
      highlights: ["Visit lowest point in Africa", "Salt lake experience", "Geological wonders", "Photography opportunities", "Local guide included"]
    },
    {
      id: 3,
      name: "Day Forest National Park",
      description: "Explore the only forest in Djibouti, home to unique wildlife and stunning canyons in the Goda Mountains.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 450,
      duration: "2 days/1 night",
      difficulty: "Moderate",
      highlights: ["Wildlife spotting", "Scenic hiking trails", "Bird watching", "Mountain views", "Camping experience"]
    },
    {
      id: 4,
      name: "Seven Brothers Islands",
      description: "Boat excursion to the volcanic islands known for exceptional diving, bird colonies, and dolphin sightings.",
      image: "https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 600,
      duration: "Full day tour",
      difficulty: "Easy to Moderate",
      highlights: ["Island hopping", "Dolphin watching", "Snorkeling opportunities", "Bird colonies", "Picnic lunch included"]
    }
  ];

  const attractions = [
    {
      name: "Ghoubbet al-Kharab",
      description: "Also known as the 'Devil's Cauldron', this bay is famous for its diving with sharks and manta rays."
    },
    {
      name: "Tadjoura City",
      description: "One of the oldest towns in Djibouti, known for its white-washed buildings and traditional culture."
    },
    {
      name: "Ardoukoba Volcano",
      description: "Hike to this volcano that last erupted in 1978, offering lunar landscapes and panoramic views."
    },
    {
      name: "Djibouti City Markets",
      description: "Experience the vibrant local culture at the Central Market and colorful Somali and Afar markets."
    }
  ];

  const travelInfo = [
    { title: "Best Time to Visit", content: "October to April for diving; November to January for whale sharks; cooler months for land activities." },
    { title: "Visa Requirements", content: "Visa on arrival for most nationalities. eVisa available online before travel." },
    { title: "Currency", content: "Djiboutian Franc (DJF). USD and EUR widely accepted." },
    { title: "Health Considerations", content: "Yellow fever vaccination recommended. Malaria risk minimal but present in some areas." }
  ];

  const imageSlides = [
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1589502308879-4c3254aeb0ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80"
  ];

  // Dive sites data
  useEffect(() => {
    // Simulating API call to fetch dive sites
    const sites = [
      {
        id: 1,
        name: "The Aquarium",
        depth: "5-25m",
        level: "Beginner",
        highlights: ["Coral gardens", "Tropical fish", "Perfect visibility", "Calm waters"]
      },
      {
        id: 2,
        name: "Whale Shark Bay",
        depth: "10-30m",
        level: "Intermediate",
        highlights: ["Whale shark encounters", "Manta rays", "Seasonal migration", "Open water"]
      },
      {
        id: 3,
        name: "The Canyon",
        depth: "15-40m",
        level: "Advanced",
        highlights: ["Dramatic drop-offs", "Strong currents", "Pelagic species", "Technical diving"]
      },
      {
        id: 4,
        name: "Coral Gardens",
        depth: "8-20m",
        level: "Beginner",
        highlights: ["Colorful corals", "Nudibranchs", "Macro photography", "Protected area"]
      }
    ];
    setDiveSites(sites);
  }, []);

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

  const handleDiveSiteSelect = (site) => {
    setSelectedDiveSite(site);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 mt-14">
      {/* Header */}
      <header className="bg-blue-900 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Djibouti</h1>
          <p className="text-xl md:text-2xl text-blue-200">Where the Desert Meets the Sea</p>
        </div>
      </header>

      {/* Hero Image Slider */}
      <section className="relative h-96 md:h-screen/2">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img 
          src={imageSlides[currentImageIndex]} 
          alt="Djibouti" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Dive into the Red Sea</h2>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Explore one of the world's most spectacular underwater worlds in the convergence of three tectonic plates
            </p>
            <button 
              className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 shadow-lg"
              onClick={() => document.getElementById('packages').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Adventures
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
              <h2 className="text-3xl font-bold text-amber-400 mb-6">Welcome to Djibouti</h2>
              <p className="text-lg text-gray-300 mb-4">
                Djibouti is a small but geographically significant nation located at the Horn of Africa, 
                where the Red Sea meets the Gulf of Aden. This strategic position has made it a cultural 
                crossroads for centuries, blending African, Arab, and French influences.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                The country offers otherworldly landscapes from salt lakes below sea level to volcanic 
                formations and some of the world's most spectacular diving sites. Djibouti's waters are 
                home to whale sharks, coral reefs, and an incredible diversity of marine life.
              </p>
              <p className="text-lg text-gray-300">
                Despite its small size, Djibouti packs an incredible variety of experiences—from the 
                lunar landscapes of Lake Assal to the underwater wonders of the Red Sea, creating a 
                destination unlike any other in the world.
              </p>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Djibouti diving" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1589502308879-4c3254aeb0ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Lake Assal" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Day Forest" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Seven Brothers Islands" 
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
              className={`px-4 py-2 rounded-full transition ${activeTab === 'diving' ? 'bg-amber-500' : 'bg-blue-700 hover:bg-blue-600'}`}
              onClick={() => setActiveTab('diving')}
            >
              Diving & Snorkeling
            </button>
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'land' ? 'bg-amber-500' : 'bg-blue-700 hover:bg-blue-600'}`}
              onClick={() => setActiveTab('land')}
            >
              Land Adventures
            </button>
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'culture' ? 'bg-amber-500' : 'bg-blue-700 hover:bg-blue-600'}`}
              onClick={() => setActiveTab('culture')}
            >
              Culture & People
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
          {/* Diving Tab */}
          {activeTab === 'diving' && (
            <div id="packages">
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Diving & Snorkeling Experiences</h2>
              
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
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-blue-300">Duration: {pkg.duration}</span>
                        <span className="text-amber-300">Level: {pkg.difficulty}</span>
                      </div>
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
                          <span className="block text-sm text-gray-400">per person</span>
                        </div>
                        <button 
                          className="bg-amber-500 hover:bg-amber-600 text-gray-900 py-2 px-6 rounded transition duration-300 font-semibold"
                          onClick={() => handlePackageSelect(pkg)}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16">
                <h3 className="text-3xl font-bold text-amber-400 mb-8 text-center">Dive Sites of Djibouti</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {diveSites.map(site => (
                    <div 
                      key={site.id} 
                      className={`bg-gray-700 p-5 rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedDiveSite?.id === site.id ? 'ring-2 ring-amber-500 transform scale-105' : 'hover:bg-gray-600'
                      }`}
                      onClick={() => handleDiveSiteSelect(site)}
                    >
                      <h4 className="text-xl font-bold text-amber-400 mb-2">{site.name}</h4>
                      <div className="mb-3">
                        <span className="text-blue-300 text-sm">Depth: {site.depth}</span>
                        <span className="block text-amber-300 text-sm">Level: {site.level}</span>
                      </div>
                      <div>
                        <h5 className="text-blue-300 font-semibold mb-1">Highlights:</h5>
                        <ul className="text-sm text-gray-300">
                          {site.highlights.map((item, index) => (
                            <li key={index} className="mb-1">• {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedDiveSite && (
                  <div className="mt-8 bg-gray-700 p-6 rounded-lg">
                    <h4 className="text-2xl font-bold text-amber-400 mb-4">About {selectedDiveSite.name}</h4>
                    <p className="text-gray-300">
                      {selectedDiveSite.name} is one of Djibouti's premier dive sites, suitable for {selectedDiveSite.level.toLowerCase()} divers. 
                      With depths ranging from {selectedDiveSite.depth}, this site offers exceptional visibility and diverse marine life 
                      throughout the year.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Land Adventures Tab */}
          {activeTab === 'land' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Land Adventures in Djibouti</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {attractions.map((item, index) => (
                  <div key={index} className="bg-gray-700 p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">{item.name}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-700 p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Unique Geological Wonders</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-blue-300 mb-2">Lake Assal</h4>
                    <p className="text-gray-300 mb-4">
                      At 155 meters below sea level, Lake Assal is the lowest point in Africa and the third 
                      lowest point on Earth. The lake's salinity level is 10 times higher than seawater, 
                      creating stunning salt formations and a unique ecosystem.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-blue-300 mb-2">Ardoukoba Volcano</h4>
                    <p className="text-gray-300 mb-4">
                      This volcano last erupted in 1978, creating a spectacular landscape of lava fields 
                      and fissures. The hike to the summit offers panoramic views of the Gulf of Tadjoura 
                      and the surrounding desert landscapes.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-blue-300 mb-2">Day Forest National Park</h4>
                    <p className="text-gray-300 mb-4">
                      The only forested area in Djibouti, located in the Goda Mountains. This unexpected 
                      green oasis is home to unique wildlife including the endangered Djibouti francolin 
                      and various monkey species.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-blue-300 mb-2">Desert Landscapes</h4>
                    <p className="text-gray-300 mb-4">
                      Much of Djibouti consists of stunning desert landscapes with volcanic rock formations, 
                      canyons, and ancient dry river beds. The stark beauty of these areas offers incredible 
                      photography opportunities, especially at sunrise and sunset.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Culture Tab */}
          {activeTab === 'culture' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Culture & People of Djibouti</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">Afar and Somali Traditions</h3>
                  <p className="text-gray-300">
                    Djibouti is primarily inhabited by two main ethnic groups: the Afar and the Somali (Issa). 
                    Both groups have rich cultural traditions including poetry, music, and dance. Traditional 
                    nomadic lifestyles continue to influence the culture, especially in rural areas.
                  </p>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">French Influence</h3>
                  <p className="text-gray-300">
                    As a former French colony, Djibouti maintains strong French influences in its language, 
                    education system, and cuisine. French is widely spoken alongside Somali and Afar, and 
                    elements of French culture blend with local traditions, particularly in Djibouti City.
                  </p>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">Islamic Heritage</h3>
                  <p className="text-gray-300">
                    The majority of Djiboutians are Sunni Muslims, and Islamic traditions play an important 
                    role in daily life. Visitors will hear the call to prayer throughout the day and should 
                    respect local customs, particularly during the holy month of Ramadan.
                  </p>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">Cuisine</h3>
                  <p className="text-gray-300">
                    Djiboutian cuisine reflects its cultural diversity, blending Somali, Afar, French, 
                    and Arab influences. Staple foods include grilled meat (especially goat), fish, rice, 
                    and pasta. Spicy sauces and French bread are common, and sweet spiced tea is a popular drink.
                  </p>
                </div>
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
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Travel Tips for Djibouti</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>Dress modestly, especially when outside tourist areas (cover shoulders and knees)</li>
                  <li>The best time for diving is October to April; whale sharks are most common November to January</li>
                  <li>Carry sufficient water and sun protection for land excursions</li>
                  <li>French is widely spoken; learning a few basic phrases is appreciated</li>
                  <li>USD and EUR are widely accepted, but carry small denominations</li>
                  <li>Respect local customs and always ask permission before photographing people</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Conservation Message */}
      <section className="py-16 bg-blue-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-amber-400 mb-6">Marine Conservation</h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto mb-8">
            Djibouti is committed to protecting its marine ecosystems. Several areas have been designated 
            as marine protected areas to preserve coral reefs and marine life. Our tours follow responsible 
            practices to minimize environmental impact and support local conservation efforts.
          </p>
          <button className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300">
            Learn About Conservation Efforts
          </button>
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
              <h3 className="text-2xl font-bold text-amber-400 mb-2">Discover Djibouti</h3>
              <p>Where adventure meets the sea</p>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-amber-400 transition duration-300">About</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Contact</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Terms</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Privacy</a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-sm">
            <p>© {new Date().getFullYear()} Djibouti Tourism. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Djibouti;