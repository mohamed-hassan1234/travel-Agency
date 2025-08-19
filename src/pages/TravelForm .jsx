import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { confirmAlert } from "react-confirm-alert";
import "react-toastify/dist/ReactToastify.css";
import "react-confirm-alert/src/react-confirm-alert.css";
import { Link } from "react-router-dom";

const TravelForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    nationality: "",
    passport: "",
    email: "",
    phone: "",
    destination: "",
    departure: "",
    returnDate: "",
    travelers: 1,
    travelType: "Economy",
    purpose: "",
    hotel: "",
    nights: 1,
    package: "Standard",
    specialRequests: "",
    paymentMethod: "Credit Card",
    cardNumber: "",
    expiry: "",
    cvv: "",
    emergencyContact: "",
    notes: "",
    terms: false,
  });

  const [submittedData, setSubmittedData] = useState([]);

  useEffect(() => {
    document.body.style.backgroundImage =
      "url('')";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundAttachment = "fixed";

    const stored = localStorage.getItem("travelData");
    if (stored) setSubmittedData(JSON.parse(stored));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const nextStep = (e) => {
    e.preventDefault();
    let requiredFields = [];
    if (step === 1)
      requiredFields = ["fullName", "dob", "gender", "nationality", "passport", "email", "phone"];
    if (step === 2) requiredFields = ["destination", "departure", "returnDate", "travelers", "purpose"];
    if (step === 3) requiredFields = ["hotel", "nights", "package"];

    const emptyFields = requiredFields.filter((field) => !formData[field]);
    if (emptyFields.length > 0) {
      toast.error("Please fill all required fields before proceeding.");
      return;
    }

    confirmAlert({
      title: "Confirmation",
      message: `Are you sure you want to go to Step ${step + 1}?`,
      buttons: [
        {
          label: "Yes",
          onClick: () => setStep(step + 1),
        },
        {
          label: "No",
        },
      ],
    });
  };

  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.terms) {
      toast.error("You must agree to Terms and Conditions!");
      return;
    }

    confirmAlert({
      title: "Submit Confirmation",
      message: "Do you confirm your registration submission?",
      buttons: [
        {
          label: "Yes",
          onClick: () => {
            const allData = [...submittedData, formData];
            localStorage.setItem("travelData", JSON.stringify(allData));
            setSubmittedData(allData);
            toast.success(`Thank you ${formData.fullName}! Registration successful.`);

            // Reset form
            setFormData({
              fullName: "",
              dob: "",
              gender: "",
              nationality: "",
              passport: "",
              email: "",
              phone: "",
              destination: "",
              departure: "",
              returnDate: "",
              travelers: 1,
              travelType: "Economy",
              purpose: "",
              hotel: "",
              nights: 1,
              package: "Standard",
              specialRequests: "",
              paymentMethod: "Credit Card",
              cardNumber: "",
              expiry: "",
              cvv: "",
              emergencyContact: "",
              notes: "",
              terms: false,
            });
            setStep(1);
          },
        },
        {
          label: "No",
        },
      ],
    });
  };

  return (
    <>
      <div className="max-w-5xl mx-auto p-6 bg-gray-900 text-white rounded-xl shadow-xl my-10 backdrop-blur-sm mt-20">
        <ToastContainer position="top-right" autoClose={3000} />
        <h2 className="text-3xl font-bold mb-6 text-center">Travel Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <label>
                Full Name *
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Date of Birth *
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Gender *
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label>
                Nationality *
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  placeholder="Enter your nationality"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Passport Number *
                <input
                  type="text"
                  name="passport"
                  value={formData.passport}
                  onChange={handleChange}
                  placeholder="Enter passport number"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Email *
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Phone *
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <label>
                Destination *
                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Enter destination"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Departure Date *
                <input
                  type="date"
                  name="departure"
                  value={formData.departure}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Return Date *
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Travelers *
                <input
                  type="number"
                  name="travelers"
                  min="1"
                  value={formData.travelers}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Travel Type
                <select
                  name="travelType"
                  value={formData.travelType}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                >
                  <option value="Tourism">Tourism</option>
                  <option value="Education">Education</option>
                  <option value="Business">Business</option>
           
                </select>
              </label>
              <label>
                Travel Purpose *
                <select
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                >
                  <option value="">Select purpose</option>
                  <option value="Tourism">Tourism</option>
                  <option value="Business">Business</option>
                </select>
              </label>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <>
              <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto">
      {/* Header */}
      <h3 className="text-3xl font-bold mb-4 text-yellow-400">🏨 Hotel Information</h3>
      <p className="text-gray-400 mb-6">
        Please provide the details of your hotel stay.
      </p>

      {/* Info Section */}
      <div className="space-y-4">
        <h1 className="text-lg font-semibold text-gray-200">
          📌 Look below and click the button to see how our hotels appear.
        </h1>
        <h1 className="text-lg font-semibold text-red-400">
          ⚠️ Note: Do not send a message directly to the hotel!  
          Please contact us — we will book your stay with a <span className="text-yellow-400 font-bold">special discount</span> because you are our valued customer. 💛
        </h1>
      </div>

      {/* Button */}
      <div className="mt-6">
        <Link
          to="/hotel"
          className="inline-block bg-yellow-500 text-black font-bold px-6 py-3 rounded-lg hover:bg-yellow-400 transition shadow-md"
        >
          View Available Hotels
        </Link>
      </div>
    </div>
            <div className="space-y-4">
              <label>
                Hotel Name *
                <input
                  type="text"
                  name="hotel"
                  value={formData.hotel}
                  onChange={handleChange}
                  placeholder="Enter hotel name"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Number of Nights *
                <input
                  type="number"
                  name="nights"
                  min="1"
                  value={formData.nights}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                />
              </label>
              <label>
                Select Package *
                <select
                  name="package"
                  value={formData.package}
                  onChange={handleChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                  required
                >
                  <option value="Standard">Standard</option>
                  <option value="Premium">Premium</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </label>
              <label>
                Special Requests
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  placeholder="Any special requests?"
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 mt-1"
                />
              </label>
            </div>
            </>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="space-y-4">
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} required />
                <span>I agree to the Terms and Conditions</span>
              </label>
              <p className="text-yellow-400 font-semibold">Review your info and click Submit to finish registration.</p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6">
            {step > 1 && (
              <button type="button" onClick={prevStep} className="bg-gray-700 px-6 py-3 rounded hover:bg-gray-600 transition">
                Back
              </button>
            )}
            {step < 4 ? (
              <button type="button" onClick={nextStep} className="ml-auto bg-yellow-500 px-6 py-3 rounded hover:bg-yellow-400 transition">
                Next
              </button>
            ) : (
              <button type="submit" className="ml-auto bg-green-500 px-6 py-3 rounded hover:bg-green-400 transition">
                Submit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Display Submitted Data */}
      {submittedData.length > 0 && (
        <div className="mt-10 ">
          <h3 className="text-2xl font-bold mb-4 text-center text-white">Submitted Registrations</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {submittedData.map((data, index) => (
              <div key={index} className="bg-gradient-to-r from-purple-700 via-pink-700 to-red-600 p-6 rounded-2xl shadow-xl transform hover:scale-105 transition duration-300">
                <h4 className="text-xl font-bold mb-2">{data.fullName}</h4>
                <p><strong>Email:</strong> {data.email}</p>
                <p><strong>Destination:</strong> {data.destination}</p>
                <p><strong>Hotel:</strong> {data.hotel}</p>
                <p><strong>Package:</strong> {data.package}</p>
                <p><strong>Travelers:</strong> {data.travelers}</p>
                <p><strong>Travel Type:</strong> {data.travelType}</p>
                <p><strong>Special Requests:</strong> {data.specialRequests || "None"}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default TravelForm;
