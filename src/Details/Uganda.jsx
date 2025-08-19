import React, { useState, useEffect } from 'react';

const Uganda = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    date: '',
    people: 1,
    message: ''
  });
  const [activeTab, setActiveTab] = useState('trekking');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Uganda tourism data
  const packages = [
    {
      id: 1,
      name: "Mountain Gorilla Trekking",
      description: "Embark on an unforgettable journey through Bwindi Impenetrable Forest to encounter rare mountain gorillas in their natural habitat.",
      image: "https://images.unsplash.com/photo-1541781550485-5a0b2a81ed4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 1500,
      duration: "3 days/2 nights",
      difficulty: "Moderate to Challenging",
      highlights: ["Gorilla tracking permit included", "Expert local guides", "Bwindi Impenetrable Forest", "Maximum 1 hour with gorillas", "Conservation fee contribution"]
    },
    {
      id: 2,
      name: "Wildlife Safari Experience",
      description: "Discover Uganda's diverse wildlife in Queen Elizabeth National Park, home to tree-climbing lions, elephants, and over 600 bird species.",
      image: "https://images.unsplash.com/photo-1597225231771-2d48b8a572ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 1200,
      duration: "4 days/3 nights",
      difficulty: "Easy",
      highlights: ["Game drives in Queen Elizabeth NP", "Boat cruise on Kazinga Channel", "Chimp tracking in Kyambura Gorge", "Bird watching", "Luxury lodge accommodation"]
    },
    {
      id: 3,
      name: "Source of the Nile Adventure",
      description: "Experience the source of the world's longest river with thrilling water activities and cultural encounters in Jinja.",
      image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 850,
      duration: "2 days/1 night",
      difficulty: "Easy to Moderate",
      highlights: ["White water rafting", "Visit Source of the Nile", "Bungee jumping", "Cultural village tour", "Sunset boat cruise"]
    },
    {
      id: 4,
      name: "Primates & Wildlife Combo",
      description: "Combine gorilla trekking with chimpanzee tracking and wildlife safaris for the ultimate Ugandan adventure.",
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80",
      price: 2200,
      duration: "7 days/6 nights",
      difficulty: "Moderate",
      highlights: ["Gorilla tracking permit", "Chimp tracking experience", "Multiple game drives", "Community visits", "Full board accommodation"]
    }
  ];

  const attractions = [
    {
      name: "Murchison Falls",
      description: "Witness the mighty Nile River forced through a 7-meter gorge, creating one of Africa's most powerful waterfalls."
    },
    {
      name: "Lake Bunyonyi",
      description: "Relax at Africa's second deepest lake, surrounded by terraced hills and over 29 islands."
    },
    {
      name: "Rwenzori Mountains",
      description: "Trek the 'Mountains of the Moon' with their unique alpine vegetation and stunning glaciers."
    },
    {
      name: "Ziwa Rhino Sanctuary",
      description: "Track Uganda's only wild rhinos on foot as part of the rhino reintroduction program."
    }
  ];

  const travelInfo = [
    { title: "Best Time to Visit", content: "June to August and December to February (dry seasons) for optimal wildlife viewing." },
    { title: "Visa Requirements", content: "eVisa available for most nationalities. Apply online before travel." },
    { title: "Currency", content: "Ugandan Shilling (UGX). USD widely accepted for tours and accommodation." },
    { title: "Health Considerations", content: "Yellow fever vaccination required. Malaria prophylaxis recommended." }
  ];

  const imageSlides = [
    "https://images.unsplash.com/photo-1541781550485-5a0b2a81ed4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1597225231771-2d48b8a572ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80",
    "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&h=600&q=80"
  ];

  // Special offer countdown
  useEffect(() => {
    const offerEndDate = new Date();
    offerEndDate.setDate(offerEndDate.getDate() + 7); // 7 days from now
    
    const interval = setInterval(() => {
      const now = new Date();
      const difference = offerEndDate - now;
      
      if (difference <= 0) {
        clearInterval(interval);
        return;
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      setCountdown({ days, hours, minutes, seconds });
    }, 1000);
    
    return () => clearInterval(interval);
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

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 mt-14">
      {/* Header */}
      <header className="bg-green-900 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Uganda</h1>
          <p className="text-xl md:text-2xl text-green-200">The Pearl of Africa</p>
        </div>
      </header>

      {/* Special Offer Banner */}
      <div className="bg-amber-600 text-gray-900 py-3 text-center">
        <div className="container mx-auto px-4">
          <p className="font-semibold">
            🎉 Special Offer: Book now and get a free cultural experience! Limited time only. 
            <span className="ml-2">
              Offer ends in: {countdown.days}d {countdown.hours}h {countdown.minutes}m {countdown.seconds}s
            </span>
          </p>
        </div>
      </div>

      {/* Hero Image Slider */}
      <section className="relative h-96 md:h-screen/2">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img 
          src={imageSlides[currentImageIndex]} 
          alt="Uganda" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Encounter Mountain Gorillas</h2>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Experience the adventure of a lifetime in Africa's most biodiverse country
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
              <h2 className="text-3xl font-bold text-amber-400 mb-6">Welcome to Uganda</h2>
              <p className="text-lg text-gray-300 mb-4">
                Known as "The Pearl of Africa," Uganda is a land of stunning natural beauty, diverse wildlife, 
                and warm, welcoming people. From the source of the Nile to the mist-covered mountains that are home 
                to endangered mountain gorillas, Uganda offers unforgettable experiences for every traveler.
              </p>
              <p className="text-lg text-gray-300 mb-4">
                Winston Churchill famously described Uganda as "from end to end a beautiful garden" with 
                "magnificent variety of shape and color." Today, visitors can confirm his words while experiencing 
                the country's rich cultural heritage and incredible biodiversity.
              </p>
              <p className="text-lg text-gray-300">
                With ten national parks and numerous wildlife reserves, Uganda offers some of Africa's best 
                primate tracking, bird watching, and classic safari experiences in a compact, accessible country.
              </p>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Uganda landscape" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1597225231771-2d48b8a572ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Uganda wildlife" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Source of the Nile" 
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" 
                alt="Uganda culture" 
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-green-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'trekking' ? 'bg-amber-500' : 'bg-green-700 hover:bg-green-600'}`}
              onClick={() => setActiveTab('trekking')}
            >
              Gorilla Trekking
            </button>
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'wildlife' ? 'bg-amber-500' : 'bg-green-700 hover:bg-green-600'}`}
              onClick={() => setActiveTab('wildlife')}
            >
              Wildlife Safaris
            </button>
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'adventure' ? 'bg-amber-500' : 'bg-green-700 hover:bg-green-600'}`}
              onClick={() => setActiveTab('adventure')}
            >
              Adventure Activities
            </button>
            <button 
              className={`px-4 py-2 rounded-full transition ${activeTab === 'practical' ? 'bg-amber-500' : 'bg-green-700 hover:bg-green-600'}`}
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
          {/* Gorilla Trekking Tab */}
          {activeTab === 'trekking' && (
            <div id="packages">
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Gorilla Trekking Experiences</h2>
              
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
                        <span className="text-green-300">Duration: {pkg.duration}</span>
                        <span className="text-amber-300">Difficulty: {pkg.difficulty}</span>
                      </div>
                      <div className="mb-4">
                        <h4 className="font-semibold text-green-300">Highlights:</h4>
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

              <div className="mt-16 bg-gray-700 p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Gorilla Trekking Guidelines</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-green-300 mb-2">Before Your Trek</h4>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                      <li>Book permits at least 3-6 months in advance</li>
                      <li>Get necessary vaccinations and travel insurance</li>
                      <li>Pack appropriate clothing and hiking boots</li>
                      <li>Hire porters to assist with your trek</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-green-300 mb-2">During Your Trek</h4>
                    <ul className="list-disc list-inside text-gray-300 space-y-2">
                      <li>Maintain a 7-meter distance from gorillas</li>
                      <li>No flash photography</li>
                      <li>Follow your guide's instructions at all times</li>
                      <li>If you're sick, postpone your trek to protect gorillas</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Wildlife Tab */}
          {activeTab === 'wildlife' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Uganda's Wildlife Safaris</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {attractions.map((item, index) => (
                  <div key={index} className="bg-gray-700 p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">{item.name}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-700 p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Uganda's National Parks</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-green-300 mb-2">Queen Elizabeth National Park</h4>
                    <p className="text-gray-300 mb-4">
                      Famous for tree-climbing lions, elephants, and the Kazinga Channel boat cruise offering 
                      incredible wildlife viewing and bird watching opportunities.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-green-300 mb-2">Murchison Falls National Park</h4>
                    <p className="text-gray-300 mb-4">
                      Home to the powerful Murchison Falls where the Nile forces through a narrow gorge, 
                      plus abundant wildlife including giraffes, lions, and hippos.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-green-300 mb-2">Bwindi Impenetrable National Park</h4>
                    <p className="text-gray-300 mb-4">
                      A UNESCO World Heritage Site protecting almost half of the world's mountain gorilla 
                      population and offering incredible primate tracking experiences.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-green-300 mb-2">Kibale National Park</h4>
                    <p className="text-gray-300 mb-4">
                      Known as the primate capital of the world, offering excellent chimpanzee tracking 
                      and encounters with 12 other primate species.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Adventure Tab */}
          {activeTab === 'adventure' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Adventure Activities in Uganda</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">White Water Rafting on the Nile</h3>
                  <p className="text-gray-300 mb-4">
                    Experience some of the world's best white water rafting on the Nile River near Jinja, 
                    with rapids ranging from grade 3 to grade 5.
                  </p>
                  <span className="text-green-300 font-semibold">Difficulty: Moderate to Challenging</span>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">Mountain Hiking</h3>
                  <p className="text-gray-300 mb-4">
                    Trek the Rwenzori Mountains (Mountains of the Moon) or Mount Elgon for stunning alpine 
                    scenery and unique vegetation zones.
                  </p>
                  <span className="text-green-300 font-semibold">Difficulty: Challenging</span>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">Zip Lining</h3>
                  <p className="text-gray-300 mb-4">
                    Soar above the Nile River on one of the world's longest zip lines, offering breathtaking 
                    views of the river and surrounding landscape.
                  </p>
                  <span className="text-green-300 font-semibold">Difficulty: Easy</span>
                </div>
                <div className="bg-gray-700 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-amber-400 mb-3">Bungee Jumping</h3>
                  <p className="text-gray-300 mb-4">
                    Take a leap from a tower overlooking the Nile River for an adrenaline-pumping experience 
                    with spectacular views.
                  </p>
                  <span className="text-green-300 font-semibold">Difficulty: Moderate</span>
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
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Travel Tips for Uganda</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>Gorilla permits must be booked well in advance through the Uganda Wildlife Authority</li>
                  <li>Pack for variable weather - layers are essential for mountain areas</li>
                  <li>Carry USD for larger expenses and UGX for smaller purchases</li>
                  <li>Respect local customs and always ask permission before photographing people</li>
                  <li>Drink bottled water and be cautious with street food</li>
                  <li>Use reputable tour operators for activities and transportation</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Conservation Message */}
      <section className="py-16 bg-green-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-amber-400 mb-6">Conservation & Sustainable Tourism</h2>
          <p className="text-xl text-green-200 max-w-3xl mx-auto mb-8">
            A portion of all tour fees contributes directly to gorilla conservation and community development projects 
            around Uganda's national parks. By visiting Uganda, you're helping protect these magnificent creatures and 
            support local communities.
          </p>
          <button className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition duration-300">
            Learn About Our Conservation Efforts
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
              <h3 className="text-2xl font-bold text-amber-400 mb-2">Discover Uganda</h3>
              <p>The Pearl of Africa awaits</p>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="hover:text-amber-400 transition duration-300">About</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Contact</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Terms</a>
              <a href="#" className="hover:text-amber-400 transition duration-300">Privacy</a>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-sm">
            <p>© {new Date().getFullYear()} Uganda Tourism. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Uganda;