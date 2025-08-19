import React from "react";
import { Link } from "react-router-dom";

const ticketsData = [
  { id: 1, country: "Egypt", city: "Cairo", price: 1500, img: "https://images.unsplash.com/photo-1598956531920-29d15caa4f40?auto=format&fit=crop&w=600&q=80" },
  { id: 2, country: "South Africa", city: "Pretoria", price: 1800, img: "https://images.unsplash.com/photo-1584624760962-77d3a4f26036?auto=format&fit=crop&w=600&q=80" },
  { id: 3, country: "Kenya", city: "Nairobi", price: 1700, img: "https://images.unsplash.com/photo-1599058917211-4b3ab460ab83?auto=format&fit=crop&w=600&q=80" },
  { id: 4, country: "Morocco", city: "Rabat", price: 1600, img: "https://images.unsplash.com/photo-1605710011363-2ed56d21fa4d?auto=format&fit=crop&w=600&q=80" },
  { id: 5, country: "Nigeria", city: "Abuja", price: 1400, img: "https://images.unsplash.com/photo-1603052875818-32f94032f56e?auto=format&fit=crop&w=600&q=80" },
  { id: 6, country: "Ghana", city: "Accra", price: 1300, img: "https://images.unsplash.com/photo-1614773809118-61f48713fc01?auto=format&fit=crop&w=600&q=80" },
  { id: 7, country: "Tanzania", city: "Dodoma", price: 1450, img: "https://images.unsplash.com/photo-1584324728596-8163b6a603cb?auto=format&fit=crop&w=600&q=80" },
  { id: 8, country: "Uganda", city: "Kampala", price: 1350, img: "https://images.unsplash.com/photo-1568230246786-fb7da3c0df41?auto=format&fit=crop&w=600&q=80" },
  { id: 9, country: "Senegal", city: "Dakar", price: 1300, img: "https://images.unsplash.com/photo-1581430872224-8a5a1a5e0e5e?auto=format&fit=crop&w=600&q=80" },
  { id: 10, country: "Algeria", city: "Algiers", price: 1550, img: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80" },
  { id: 11, country: "Tunisia", city: "Tunis", price: 1450, img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=600&q=80" },
  { id: 12, country: "Libya", city: "Tripoli", price: 1400, img: "https://images.unsplash.com/photo-1575408264798-b50b252663e6?auto=format&fit=crop&w=600&q=80" },
  { id: 13, country: "Ethiopia", city: "Addis Ababa", price: 1600, img: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80" },
  { id: 14, country: "Rwanda", city: "Kigali", price: 1550, img: "https://images.unsplash.com/photo-1568230246786-fb7da3c0df41?auto=format&fit=crop&w=600&q=80" },
  { id: 15, country: "Cameroon", city: "Yaoundé", price: 1500, img: "https://images.unsplash.com/photo-1581430872224-8a5a1a5e0e5e?auto=format&fit=crop&w=600&q=80" },
  { id: 16, country: "Angola", city: "Luanda", price: 1650, img: "https://images.unsplash.com/photo-1603052875818-32f94032f56e?auto=format&fit=crop&w=600&q=80" },
  { id: 17, country: "Mozambique", city: "Maputo", price: 1400, img: "https://images.unsplash.com/photo-1605710011363-2ed56d21fa4d?auto=format&fit=crop&w=600&q=80" },
  { id: 18, country: "Zambia", city: "Lusaka", price: 1450, img: "https://images.unsplash.com/photo-1584624760962-77d3a4f26036?auto=format&fit=crop&w=600&q=80" },
  { id: 19, country: "Malawi", city: "Lilongwe", price: 1300, img: "https://images.unsplash.com/photo-1598956531920-29d15caa4f40?auto=format&fit=crop&w=600&q=80" },
  { id: 20, country: "Namibia", city: "Windhoek", price: 1600, img: "https://images.unsplash.com/photo-1614773809118-61f48713fc01?auto=format&fit=crop&w=600&q=80" },
  { id: 21, country: "Botswana", city: "Gaborone", price: 1550, img: "https://images.unsplash.com/photo-1603052875818-32f94032f56e?auto=format&fit=crop&w=600&q=80" },
  { id: 22, country: "Lesotho", city: "Maseru", price: 1450, img: "https://images.unsplash.com/photo-1584324728596-8163b6a603cb?auto=format&fit=crop&w=600&q=80" },
  { id: 23, country: "Eswatini", city: "Mbabane", price: 1400, img: "https://images.unsplash.com/photo-1605710011363-2ed56d21fa4d?auto=format&fit=crop&w=600&q=80" },
  { id: 24, country: "Seychelles", city: "Victoria", price: 1700, img: "https://images.unsplash.com/photo-1603052875818-32f94032f56e?auto=format&fit=crop&w=600&q=80" },
  { id: 25, country: "Mauritius", city: "Port Louis", price: 1650, img: "https://images.unsplash.com/photo-1598956531920-29d15caa4f40?auto=format&fit=crop&w=600&q=80" },
  { id: 26, country: "Madagascar", city: "Antananarivo", price: 1500, img: "https://images.unsplash.com/photo-1584624760962-77d3a4f26036?auto=format&fit=crop&w=600&q=80" },
  { id: 27, country: "Sao Tome and Principe", city: "São Tomé", price: 1400, img: "https://images.unsplash.com/photo-1599058917211-4b3ab460ab83?auto=format&fit=crop&w=600&q=80" },
  { id: 28, country: "Guinea", city: "Conakry", price: 1300, img: "https://images.unsplash.com/photo-1605710011363-2ed56d21fa4d?auto=format&fit=crop&w=600&q=80" },
  { id: 29, country: "Burkina Faso", city: "Ouagadougou", price: 1350, img: "https://images.unsplash.com/photo-1603052875818-32f94032f56e?auto=format&fit=crop&w=600&q=80" },
  { id: 30, country: "Mali", city: "Bamako", price: 1450, img: "https://images.unsplash.com/photo-1584324728596-8163b6a603cb?auto=format&fit=crop&w=600&q=80" },
  { id: 31, country: "Chad", city: "N'Djamena", price: 1500, img: "https://images.unsplash.com/photo-1605710011363-2ed56d21fa4d?auto=format&fit=crop&w=600&q=80" },
  { id: 32, country: "Central African Republic", city: "Bangui", price: 1600, img: "https://images.unsplash.com/photo-1603052875818-32f94032f56e?auto=format&fit=crop&w=600&q=80" },
  { id: 33, country: "Gabon", city: "Libreville", price: 1700, img: "https://images.unsplash.com/photo-1598956531920-29d15caa4f40?auto=format&fit=crop&w=600&q=80" },
  { id: 34, country: "Equatorial Guinea", city: "Malabo", price: 1650, img: "https://images.unsplash.com/photo-1584624760962-77d3a4f26036?auto=format&fit=crop&w=600&q=80" },
  { id: 35, country: "Sierra Leone", city: "Freetown", price: 1500, img: "https://images.unsplash.com/photo-1599058917211-4b3ab460ab83?auto=format&fit=crop&w=600&q=80"}
]

 


const Tickets = () => {
  return (
    <section className="bg-gray-900 py-12">
      <div className="text-center text-3xl font-bold text-white mb-10 mt-5">
        All Available Tickets
      </div>

      <div className="max-w-7xl mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {ticketsData.map((ticket, index) => (
          <div
            key={ticket.id}
            className={`bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col animate-slide-up delay-${index * 100} hover:scale-105 hover:-translate-y-2 transition-all duration-300`}
          >
            <img
              src={ticket.img}
              alt={`${ticket.country} - ${ticket.city}`}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 flex flex-col flex-1 justify-between">
              <h2 className="text-xl font-semibold text-white mb-2">
                {ticket.country} - {ticket.city}
              </h2>
              <p className="text-gray-300 mb-4">${ticket.price.toLocaleString()}</p>
              <Link to="/travel">
                <button className="mt-auto bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-2 px-4 rounded transition">
                  Book Ticket
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tickets;
