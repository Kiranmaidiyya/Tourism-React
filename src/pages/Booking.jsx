import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import places from "../data/places.json";

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Get place from URL or default to first one
  const placeSlug = searchParams.get("place");
  const initialPlace = places.find(p => p.slug === placeSlug) || places[0];

  const [selectedPlace, setSelectedPlace] = useState(initialPlace);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("solo");

  // Multipliers for different package types
  const multipliers = {
    solo: 1,
    couple: 1.8,
    family: 3.5,
  };

  const totalPrice = selectedPlace ? selectedPlace.basePrice * multipliers[type] : 0;

  const handleBooking = () => {
    if (!name || !email || !phone || !date) {
      alert("Please fill in all fields");
      return;
    }

    const newBooking = {
      id: Date.now(),
      name,
      email,
      phone,
      date,
      type,
      placeSlug: selectedPlace.slug,
      placeTitle: selectedPlace.title,
      nights: 4,
      days: 5,
      price: totalPrice,
    };

    // Save booking to localStorage
    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
    existing.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(existing));

    // Create ticket
    const tickets = JSON.parse(localStorage.getItem("tickets") || "[]");
    const ticket = {
      ticketId: "TIC" + Date.now().toString().slice(-6),
      ...newBooking,
    };
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));

    alert("Booking confirmed! Generating ticket...");
    navigate("/tickets");
  };

  return (
    <div className="min-h-screen bg-background py-16 px-6 flex justify-center items-start">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold mb-12 text-center text-primary">Book Your Dream Trip</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Booking Form Section */}
          <div className="bg-white p-8 rounded-2xl shadow-custom h-fit">
            <h3 className="text-xl font-bold mb-6 text-gray-800">Trip Details</h3>

            <div className="space-y-4">
              {/* Destination Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                <select
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow bg-white"
                  value={selectedPlace.slug}
                  onChange={(e) => setSelectedPlace(places.find(p => p.slug === e.target.value))}
                >
                  {places.map(p => (
                    <option key={p.slug} value={p.slug}>{p.title} - ₹{p.basePrice.toLocaleString()}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +1 234 567 890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Travel Date</label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Package Type</label>
                <select
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700 transition-shadow bg-white"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="solo">Solo (1 Traveler)</option>
                  <option value="couple">Couple (2 Travelers)</option>
                  <option value="family">Family (4 Travelers)</option>
                </select>
              </div>

              <div className="pt-4 border-t border-gray-100 mt-6 bg-gray-50 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 flex justify-between items-center">
                  <span>Total Price:</span>
                  <span className="text-primary text-2xl">₹{totalPrice.toLocaleString()}</span>
                </h3>
                <p className="text-xs text-gray-500 mt-1 text-right">Includes taxes & fees</p>
              </div>

              <button
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-lg shadow-md transition-all mt-6 transform active:scale-95 text-lg"
                onClick={handleBooking}
              >
                Confirm & Pay
              </button>
            </div>
          </div>

          {/* Founder / Credits Section */}
          <div className="bg-white p-8 rounded-2xl shadow-custom h-fit text-center sticky top-24">
            <h3 className="text-xl font-bold text-gray-400 uppercase tracking-widest mb-8">Meet the Founder</h3>

            <div className="relative w-48 h-48 mx-auto mb-6">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl transform translate-y-4"></div>
              <img
                src="/assets/founder.jpg"
                alt="Shaik Afroz"
                className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
              />
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-2">SHAIK AFROZ</h2>
            <p className="text-primary font-bold tracking-wider text-sm mb-6">FOUNDER / CEO</p>

            <p className="text-gray-600 italic leading-relaxed mb-8">
              "At Dream Travel, we believe that travel is the only thing you buy that makes you richer. My mission is to help you explore the world's most beautiful destinations with ease and comfort."
            </p>

            <div className="flex justify-center gap-4">
              {/* Social Icons Placeholder */}
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
