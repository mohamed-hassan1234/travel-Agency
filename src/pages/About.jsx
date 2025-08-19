import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, PlayIcon, PauseIcon, AcademicCapIcon, UserGroupIcon, ShieldCheckIcon, PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { Mail, Facebook, Twitter, Instagram, Linkedin, Phone } from "lucide-react";

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Sample airplane data
  const airplanes = [
    {
      id: 1,
      name: "Boeing 787 Dreamliner",
      description: "The most innovative and efficient airliner with composite materials and advanced aerodynamics.",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80"
    },
    {
      id: 2,
      name: "Airbus A350",
      description: "The long-range, twin-engine wide-body airliner with carbon-fiber reinforced polymer wings.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80"
    },
    {
      id: 3,
      name: "Boeing 747-8",
      description: "The iconic jumbo jet with a lengthened fuselage, improved wings and improved efficiency.",
      image: "https://images.unsplash.com/photo-1556388155-2ed561892abd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
      id: 4,
      name: "Embraer E195-E2",
      description: "The most efficient and sustainable single-aisle aircraft in its class with advanced fly-by-wire technology.",
      image: "https://images.unsplash.com/photo-1556388158-6d6e22c343b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  // Features data
  const features = [
    {
      name: "Advanced Technology",
      description: "Cutting-edge avionics and flight systems for maximum safety and efficiency.",
      icon: AcademicCapIcon
    },
    {
      name: "Passenger Comfort",
      description: "Spacious cabins, reduced noise levels, and improved air quality for a better travel experience.",
      icon: UserGroupIcon
    },
    {
      name: "Safety First",
      description: "State-of-the-art safety systems and redundant controls for peace of mind.",
      icon: ShieldCheckIcon
    }
  ];

  // Auto-play slideshow
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev === airplanes.length - 1 ? 0 : prev + 1));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, airplanes.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === airplanes.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? airplanes.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white ">
      {/* Navigation */}
      

      {/* Hero Section with Slideshow */}
      <div className="relative h-screen">
        {/* Slideshow */}
        {airplanes.map((airplane, index) => (
          <div
            key={airplane.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={airplane.image}
              alt={airplane.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/70 to-transparent"></div>
          </div>
        ))}
        
        {/* Slideshow Content */}
        <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
              {airplanes[currentSlide].name}
            </h1>
            <p className="text-xl text-gray-300 mb-8 animate-fade-in-delay">
              {airplanes[currentSlide].description}
            </p>
            <div className="flex space-x-4 animate-fade-in-delay-2">
              <Link to="/explore">
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md text-lg font-medium transition transform hover:-translate-y-1">
                  Explore Model
                </button>
              </Link>
              <Link >
                <button className="bg-transparent border border-white hover:bg-white/10 px-6 py-3 rounded-md text-lg font-medium transition transform hover:-translate-y-1">
                  Virtual Tour
                </button>
              </Link>
             
            </div>
          </div>
        </div>
        
        {/* Slideshow Controls */}
        <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center items-center space-x-4">
          <button onClick={prevSlide} className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition">
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          
          <button onClick={() => setIsPlaying(!isPlaying)} className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition">
            {isPlaying ? <PauseIcon className="h-6 w-6" /> : <PlayIcon className="h-6 w-6" />}
          </button>
          
          <button onClick={nextSlide} className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition">
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center space-x-2">
          {airplanes.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8 bg-blue-600' : 'w-3 bg-gray-500'}`}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Revolutionary Aviation Technology</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover the cutting-edge innovations that make our aircraft the most advanced in the skies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-md mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.name}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Models Section */}
      <div className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Aircraft Models</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Explore our range of advanced aircraft designed for efficiency, comfort, and performance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {airplanes.map((airplane, index) => (
              <div 
                key={airplane.id} 
                className="group relative overflow-hidden rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-500"
              >
                <img 
                  src={airplane.image} 
                  alt={airplane.name} 
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold mb-2">{airplane.name}</h3>
                  <p className="text-gray-300 mb-4">{airplane.description}</p>
                  <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-blue-900/50 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience the Future of Aviation</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Join thousands of satisfied passengers who have experienced the comfort and innovation of our aircraft
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-md text-lg font-medium transition transform hover:-translate-y-1">
              Book a Flight
            </button>
            <button className="bg-transparent border border-white hover:bg-white/10 px-8 py-4 rounded-md text-lg font-medium transition transform hover:-translate-y-1">
              Virtual Tour
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 bg-blue-500 rounded-md transform rotate-45"></div>
                <span className="ml-2 text-xl font-bold">AeroVision</span>
              </div>
              <p className="text-gray-400">
                Leading the aviation industry with innovative aircraft design and technology.
              </p>
            </div>
            
            
            
            <div>
              <h3 className="text-lg font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <Link to="/about"><li className="text-gray-400 hover:text-white transition">About Us</li></Link>
                <Link to="/contact"><li className="text-gray-400 hover:text-white transition">Contact Us</li></Link>
                <Link to="/"><li className="text-gray-400 hover:text-white transition">Our Page</li></Link>
                <Link to="/hotel"><li className="text-gray-400 hover:text-white transition">Hotel</li></Link>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-400">
                  <PhoneIcon className="h-5 w-5 mr-2" /> +1 (555) 123-4567
                </li>
                <li className="flex items-center text-gray-400">
                  <EnvelopeIcon className="h-5 w-5 mr-2" /> info@aerovision.com
                </li>
                <li className="flex items-center text-gray-400">
                  <MapPinIcon className="h-5 w-5 mr-2" /> 123 Aviation Way, Seattle, WA
                </li>
              </ul>
            </div>
            
          </div>
          
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">© 2023 AeroVision. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Cookie Policy</a>
            </div>
          </div>
          
          <div>
          <h3 className="text-lg font-semibold mb-3">Connect with Us</h3>
          
        </div>
        <div className="flex justify-center md:justify-start space-x-4">
            <a href="mailto:example@email.com" className="p-2 bg-gray-800 rounded-full hover:bg-gray-700">
              <Mail size={20} />
            </a>
            <a href="https://wa.me/+2520619821666" className="p-2 bg-gray-800 rounded-full hover:bg-green-600">
              <Phone size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-pink-600">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-sky-500">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-500">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;