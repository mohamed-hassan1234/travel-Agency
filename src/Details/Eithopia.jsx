import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Ethiopia = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    date: '',
    people: 1,
    message: ''
  });
  const [activeTab, setActiveTab] = useState('attractions');

  const attractions = [
    { id: 1, name: "Lalibela Rock-Hewn Churches", description: "Discover the 11 medieval monolithic cave churches...", image: "https://images.unsplash.com/photo-1589098614516-cf5a5325b1de?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80", price: 950, duration: "4 days/3 nights", highlights: ["Church of St. George", "Bete Medhane Alem", "Religious ceremonies", "Local guide included"] },
    { id: 2, name: "Simien Mountains National Park", description: "Trek through 'the roof of Africa' with dramatic landscapes...", image: "https://images.unsplash.com/photo-1605004608740-1c51fb75634a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80", price: 850, duration: "5 days/4 nights", highlights: ["Gelada baboon troops", "Ras Dashen peak", "Dramatic escarpments", "Guided trekking"] },
    { id: 3, name: "Axum Historical Sites", description: "Explore the ancient capital of the Aksumite Empire...", image: "https://images.unsplash.com/photo-1626225017286-6d1f0d1e029f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80", price: 750, duration: "3 days/2 nights", highlights: ["Obelisk of Axum", "Queen of Sheba's Palace", "St. Mary of Zion Church", "Archaeological museums"] },
    { id: 4, name: "Danakil Depression", description: "Visit one of the hottest places on Earth with its surreal landscapes...", image: "https://images.unsplash.com/photo-1605004838579-70bb495b1666?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=500&q=80", price: 1100, duration: "4 days/3 nights", highlights: ["Erta Ale volcano", "Dallol sulfur springs", "Salt mining", "Multicolored landscapes"] }
  ];

  const culturalHighlights = [
    { title: "Coffee Ceremony", description: "Participate in Ethiopia's traditional coffee ceremony..." },
    { title: "Timket Festival", description: "Experience the Epiphany celebrations featuring vibrant processions..." },
    { title: "Traditional Cuisine", description: "Sample injera (sourdough flatbread) with various stews (wat)..." },
    { title: "Ethiopian Orthodox Christianity", description: "Witness ancient religious traditions dating back to the 4th century AD." }
  ];

  const travelInfo = [
    { title: "Best Time to Visit", content: "October to June (dry season). Danakil: Nov-Mar." },
    { title: "Visa Requirements", content: "eVisa available for most nationalities. Apply online." },
    { title: "Currency", content: "Ethiopian Birr (ETB). USD accepted for tours." },
    { title: "Health Considerations", content: "Yellow fever vaccination recommended. Malaria prophylaxis for certain regions." }
  ];

  const handlePackageSelect = (pkg) => {
    setSelectedPackage(pkg);
    setShowBookingModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails({ ...bookingDetails, [name]: value });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${bookingDetails.name}! Your booking request for ${selectedPackage.name} has been received.`);
    setShowBookingModal(false);
    setBookingDetails({ name: '', email: '', date: '', people: 1, message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 mt-14">
      {/* Header */}
      <header className="bg-gray-800 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">Discover Ethiopia</h1>
          <p className="text-xl md:text-2xl text-gray-300">Land of Origins, Ancient History, and Natural Wonders</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gray-800 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-amber-400">The Cradle of Humanity</h2>
          <p className="text-xl max-w-3xl mx-auto mb-8 text-gray-200">
            Explore ancient civilizations, breathtaking landscapes, and unique cultural traditions in one of Africa's most fascinating destinations.
          </p>
          <button 
            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 shadow-lg"
            onClick={() => document.getElementById('packages').scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Tours
          </button>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-amber-400 mb-6">Welcome to Ethiopia</h2>
              <p className="text-gray-300 mb-4">Ethiopia is a land of stunning contrasts—from the highest peaks to the lowest points of the Danakil Depression...</p>
              <p className="text-gray-300 mb-4">As the birthplace of coffee and home to ancient Christian traditions...</p>
              <p className="text-gray-300">With over 80 ethnic groups, each with their own language and traditions...</p>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1673451332546-e4f8cae6d0d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" alt="Ethiopian landscape" className="rounded-lg shadow-lg"/>
                <img src="https://images.unsplash.com/photo-1665923734510-6b7e3d5fbf18?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" alt="Ethiopian culture" className="rounded-lg shadow-lg"/>
                <img src="https://images.unsplash.com/photo-1665923734510-6b7e3d5fbf18?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" alt="Ethiopian coffee ceremony" className="rounded-lg shadow-lg"/>
                <img src="https://images.unsplash.com/photo-1605004838520-ef5e2a5c5b6a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=300&q=80" alt="Ethiopian food" className="rounded-lg shadow-lg"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs and Content */}
      <section className="py-8 bg-gray-800 text-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <button className={`px-4 py-2 rounded-full transition ${activeTab === 'attractions' ? 'bg-amber-500' : 'bg-gray-700 hover:bg-gray-600'}`} onClick={() => setActiveTab('attractions')}>Attractions</button>
            <button className={`px-4 py-2 rounded-full transition ${activeTab === 'culture' ? 'bg-amber-500' : 'bg-gray-700 hover:bg-gray-600'}`} onClick={() => setActiveTab('culture')}>Culture</button>
            <button className={`px-4 py-2 rounded-full transition ${activeTab === 'practical' ? 'bg-amber-500' : 'bg-gray-700 hover:bg-gray-600'}`} onClick={() => setActiveTab('practical')}>Travel Info</button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          {activeTab === 'attractions' && (
            <div id="packages">
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Ethiopia's Must-See Attractions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {attractions.map(attraction => (
                  <div key={attraction.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <img src={attraction.image} alt={attraction.name} className="w-full h-56 object-cover"/>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-amber-400 mb-2">{attraction.name}</h3>
                      <p className="text-gray-300 mb-4">{attraction.description}</p>
                      <div className="mb-4">
                        <h4 className="font-semibold text-amber-300">Highlights:</h4>
                        <ul className="list-disc list-inside text-gray-300">
                          {attraction.highlights.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div>
                          <span className="text-amber-500 font-bold text-xl">${attraction.price}</span>
                          <span className="block text-sm text-gray-400">{attraction.duration}</span>
                        </div>
               <Link to="/travel">       <button  className="bg-gray-700 hover:bg-gray-600 text-white py-2 px-6 rounded transition duration-300">Book Now</button></Link>  
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'culture' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Cultural Highlights of Ethiopia</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {culturalHighlights.map((item, index) => (
                  <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">{item.title}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'practical' && (
            <div>
              <h2 className="text-4xl font-bold text-center text-amber-400 mb-12">Practical Travel Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {travelInfo.map((info, index) => (
                  <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-amber-400 mb-3">{info.title}</h3>
                    <p className="text-gray-300">{info.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-200 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-amber-400 mb-4">Discover Ethiopia</h3>
          <p className="text-gray-400">Journey through ancient civilizations</p>
          <p className="pt-8 text-sm text-gray-500">© {new Date().getFullYear()} Ethiopia Tourism. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Ethiopia;
