import React, { useState, useEffect } from "react";

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [contacts, setContacts] = useState([]);

  // Load saved contacts on first render
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("contacts")) || [];
    setContacts(saved);
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedContacts = [...contacts, formData];
    setContacts(updatedContacts);
    localStorage.setItem("contacts", JSON.stringify(updatedContacts));
    setFormData({ name: "", email: "", message: "" }); // reset form
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      {/* Form */}
      <h1 className="text-3xl font-bold text-center mb-6">📩 Contact Us</h1>
      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-gray-800 p-6 rounded-2xl shadow-lg space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          rows="4"
          className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
          required
        ></textarea>
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-semibold transition"
        >
          Send Message
        </button>
      </form>

      {/* Saved Contacts */}
      <h2 className="text-2xl font-semibold mt-10 mb-4 text-center">
        📝 Saved Messages
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((c, index) => (
          <div
            key={index}
            className="bg-gray-800 p-4 rounded-xl shadow-md hover:scale-105 transform transition"
          >
            <h3 className="text-lg font-bold text-blue-400">{c.name}</h3>
            <p className="text-sm text-gray-300">{c.email}</p>
            <p className="mt-2 text-gray-200">{c.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
