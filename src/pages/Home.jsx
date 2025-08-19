import React from "react";
import SplitText from "../bits UI/SplitText";
import TextType from "../bits UI/TextType";
import PopularDestinations from "../components/PopularDestinations";
import LogoLoop from "../bits UI/LogoLoop";
import {
  FaPlane, // Flights / Air travel
  FaHotel, // Hotels
  FaMapMarkedAlt, // Maps / Location
  FaTicketAlt, // Tickets
  FaSuitcase, // Luggage / Packing
  FaCar, // Car / Transport
  FaShip, // Cruises / Boats
  FaUmbrellaBeach, // Beach / Vacation
  FaMountain, // Hiking / Adventure
  FaStar, // Favorite destinations
  FaBus, // Bus / Ground travel
  FaPassport, // Passport / International travel
} from "react-icons/fa";
import AnimatedContent from "../bits UI/AnimatedContent";
import { Link } from "react-router-dom";
import FeaturedTours from "../components/FeaturedTours";
import Footer from "../components/Footer ";

const travelIcons = [
  { node: <FaPlane />, title: "Flights", href: "#" },
  { node: <FaHotel />, title: "Hotels", href: "#" },
  { node: <FaMapMarkedAlt />, title: "Maps", href: "#" },
  { node: <FaTicketAlt />, title: "Tickets", href: "#" },
  { node: <FaSuitcase />, title: "Luggage", href: "#" },
  { node: <FaCar />, title: "Car Rental", href: "#" },
  { node: <FaShip />, title: "Cruises", href: "#" },
  { node: <FaUmbrellaBeach />, title: "Beach", href: "#" },
  { node: <FaMountain />, title: "Adventure", href: "#" },
  { node: <FaStar />, title: "Favorites", href: "#" },
  { node: <FaBus />, title: "Bus Travel", href: "#" },
  { node: <FaPassport />, title: "Passport", href: "#" },
];

const Home = () => {
  return (
    <>
      <section className="relative bg-gradient-to-r from-black via-gray-900 to-black overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-16 sm:pb-20 md:pb-24 lg:max-w-2xl lg:w-full lg:pb-32 xl:pb-36">
            <div className="pt-12 sm:pt-16 lg:pt-20 lg:pb-14">
              <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
                <div className="sm:text-center lg:text-left">
                  {/* Animated heading */}
                  <SplitText
                    text="Hello Everyone Welcome"
                    className="text-3xl sm:text-3xl md:text-5xl lg:text-5xl font-extrabold text-white text-center lg:text-left"
                    delay={100}
                    duration={0.6}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                    threshold={0.1}
                    rootMargin="-100px"
                    textAlign="center"
                  />

                  {/* Typing effect */}
                  <div className="space-y-2 text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium mt-10">
                    <p>Explore the world's most breathtaking </p>
                    <TextType
                      text={[
                        "our expertly crafted travel experiences.",
                        "Let us handle the details while you enjoy the journey.",
                      ]}
                      typingSpeed={85}
                      pauseDuration={1500}
                      showCursor={true}
                      cursorCharacter="|"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="mt-6 sm:mt-12 md:mt-16 sm:flex sm:justify-center lg:justify-start flex-wrap gap-4">
                    <Link
                      to="/explore"
                      className="rounded-xl shadow-lg px-8 py-3 text-base font-semibold text-white bg-yellow-400 hover:bg-yellow-300 transition md:text-lg md:px-10 md:py-4"
                    >
                      Explore Tours
                    </Link>
                    <a
                      href="https://www.youtube.com/@DrewBinsky"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl ml-4 shadow-lg px-8 py-3 text-base font-semibold border border-white text-white hover:bg-white hover:text-blue-900 transition md:text-lg md:px-10 md:py-4"
                    >
                      Watch Video
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Image */}
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 flex justify-center lg:justify-end">
          <img
            className="w-[300px] sm:w-[350px] md:w-[400px] lg:w-[450px] h-[250px] max-h-[70vh] sm:max-h-[80vh] lg:max-h-[90vh] object-cover rounded-3xl mt-10 sm:mt-[100px] md:mt-[100px] lg:mt-32 mr-0 sm:mr-10 lg:mr-20 shadow-2xl animate-float-xy"
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80"
            alt="Travel destination"
          />
        </div>
      </section>

      {/* Popular Destinations */}
      <PopularDestinations />
      <div
        className=" p-20 bg-gray-900 text-white"
        style={{ height: "200px", position: "relative", overflow: "hidden" }}
      >
        <LogoLoop
          logos={travelIcons}
          speed={120}
          direction="left"
          logoHeight={48}
          gap={40}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#"
          ariaLabel="App features"
        />
      </div>
     <AnimatedContent
  distance={150}
  direction="horizontal"  // 👈 change from vertical to horizontal
  reverse={false}
  duration={1.2}
  ease="bounce.out"
  initialOpacity={0.2}
  animateOpacity
  scale={1.1}
  threshold={0.2}
  delay={0.3}
>
  <div className="bg-gray-900 text-white flex items-center justify-center h-32 text-3xl font-bold p-10">
    <Link to="/travel">
      <button className="bg-blue-500 text-white px-20 py-10 rounded-lg">
        Register
      </button>
    </Link>
  </div>
</AnimatedContent>

      <FeaturedTours />

      <div class="bg-gray-900 min-h-screen text-white p-10">
        <div class="max-w-3xl mx-auto space-y-4">
          <h2 class="text-2xl font-semibold mb-6 text-center">
            {" "}
            Travel Stories - Comments
          </h2>

          <div class="p-5 bg-gray-800 rounded-xl shadow-md">
            <p>
              "Visiting the pyramids in Egypt was like stepping back in time.
              Truly magical!"
            </p>
            <span class="text-sm text-gray-400">– Ahmed, Egypt Trip</span>
          </div>

          <div class="p-5 bg-gray-800 rounded-xl shadow-md">
            <p>
              "The safari in Kenya was unforgettable, I saw lions up close for
              the first time!"
            </p>
            <span class="text-sm text-gray-400">– Sarah, Kenya Adventure</span>
          </div>

          <div class="p-5 bg-gray-800 rounded-xl shadow-md">
            <p>
              "Walking around the streets of Paris at night felt like living
              inside a dream."
            </p>
            <span class="text-sm text-gray-400">– Lucas, Paris Journey</span>
          </div>

          <div class="p-5 bg-gray-800 rounded-xl shadow-md">
            <p>
              "Hiking in the Swiss Alps gave me peace I’ve never felt before.
              Absolutely breathtaking."
            </p>
            <span class="text-sm text-gray-400">– Mia, Switzerland Hike</span>
          </div>

          <div class="p-5 bg-gray-800 rounded-xl shadow-md">
            <p>
              "The beaches in Maldives are paradise on Earth. Crystal clear
              water everywhere!"
            </p>
            <span class="text-sm text-gray-400">– John, Maldives Escape</span>
          </div>

          <div class="p-5 bg-gray-800 rounded-xl shadow-md">
            <p>
              "Tokyo was vibrant and futuristic, but still deeply traditional. I
              loved it!"
            </p>
            <span class="text-sm text-gray-400">– Aiko, Tokyo Trip</span>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
