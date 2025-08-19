import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SomaliCoast = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isBooked, setIsBooked] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1544551763-46a013bb70f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ];

  const features = [
    "Pristine white sand beaches",
    "Rich Somali cultural heritage",
    "Crystal clear turquoise waters",
    "Authentic local cuisine",
    "Historical landmarks",
    "Vibrant marine life"
  ];

  const itinerary = [
    { day: 1, title: "Arrival in Mogadishu", description: "Settle into your beachfront accommodation and enjoy a welcome dinner." },
    { day: 2, title: "Historic Mogadishu Tour", description: "Explore the old town and visit the Arba'a Rukun Mosque." },
    { day: 3, title: "Coastal Excursion", description: "Visit the pristine beaches of Jazeera and enjoy water sports." },
    { day: 4, title: "Cultural Experience", description: "Traditional Somali cooking class and cultural performance." },
    { day: 5, title: "Free Day", description: "Relax on the beach or opt for an excursion to Laas Geel caves." },
    { day: 6, title: "Departure", description: "Farewell breakfast and transfer to the airport." }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleBooking = () => {
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white mt-14">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${images[selectedImage]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.7
          }}
        />
        <div className="absolute inset-0 bg-black opacity-60"></div>
        
        <div className="relative z-10 text-center px-4 md:px-0">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-yellow-400">Somali Coast</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Discover untouched beaches and rich Somali cultural heritage
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setShowGallery(true)}
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              View Gallery
            </button>
            <Link to="/travel">
            <button 
              
              className="border-2 border-yellow-500 hover:bg-yellow-500 text-yellow-500 hover:text-gray-900 font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              BOOK
            </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4 md:px-16 lg:px-32">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-yellow-400">Experience the Somali Coast</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition duration-300">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature}</h3>
              <p className="text-gray-400">Experience this unique aspect of Somali coastal beauty and culture.</p>
            </div>
          ))}
        </div>
      </div>

      {/* Itinerary Section */}
      <div className="py-16 px-4 md:px-16 lg:px-32 bg-gray-800">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-yellow-400">6-Day Journey</h2>
        
        <div className="max-w-4xl mx-auto">
          {itinerary.map((item, index) => (
            <div key={index} className="flex mb-8">
              <div className="flex flex-col items-center mr-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-gray-900 font-bold">
                  {item.day}
                </div>
                {index !== itinerary.length - 1 && (
                  <div className="w-1 h-full bg-yellow-500 mt-2"></div>
                )}
              </div>
              <div className="bg-gray-700 p-6 rounded-lg flex-1 hover:bg-gray-600 transition duration-300">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cultural Highlights */}
      <div className="py-16 px-4 md:px-16 lg:px-32">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-yellow-400">Cultural Heritage</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Traditional Somali Culture</h3>
            <p className="text-gray-300 mb-4">
              The Somali Coast is home to a rich cultural heritage that dates back centuries. Experience the warm hospitality
              of the Somali people, their unique traditions, and vibrant arts.
            </p>
            <p className="text-gray-300 mb-4">
              Somali culture is characterized by its poetry, music, and distinctive architecture that reflects influences
              from Arab, Persian, and African civilizations.
            </p>
            <ul className="list-disc list-inside text-gray-300 ml-4">
              <li>Traditional Somali dance performances</li>
              <li>Handicraft workshops and artisan visits</li>
              <li>Historical sites and ancient ruins</li>
              <li>Local cuisine and traditional coffee ceremonies</li>
            </ul>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-4">Travel Information</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-yellow-400">Best Time to Visit</h4>
                <p className="text-gray-300">December to February for cooler temperatures</p>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-400">Included in Package</h4>
                <p className="text-gray-300">Accommodation, meals, guided tours, and domestic transportation</p>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-400">Not Included</h4>
                <p className="text-gray-300">International flights, travel insurance, and personal expenses</p>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-400">Difficulty Level</h4>
                <p className="text-gray-300">Moderate - suitable for most travelers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-yellow-400">Gallery</h3>
              <button 
                onClick={() => setShowGallery(false)}
                className="text-gray-400 hover:text-white"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <div className="mb-6 relative h-96">
              <img 
                src={images[selectedImage]} 
                alt="Somali Coast" 
                className="w-full h-full object-cover rounded-lg"
              />
              <button 
                onClick={() => setSelectedImage((selectedImage - 1 + images.length) % images.length)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
              </button>
              <button 
                onClick={() => setSelectedImage((selectedImage + 1) % images.length)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 p-2 rounded-full"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, index) => (
                <div 
                  key={index} 
                  className={`cursor-pointer rounded-lg overflow-hidden ${selectedImage === index ? 'ring-2 ring-yellow-500' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`Somali Coast ${index + 1}`} className="w-full h-20 object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 py-12 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gray-400">© 2023 Somali Coast Adventures. All rights reserved.</p>
          <p className="text-gray-500 mt-2">Experience the beauty and heritage of the Somali Coast</p>
        </div>
      </footer>
    </div>
  );
};

export default SomaliCoast;