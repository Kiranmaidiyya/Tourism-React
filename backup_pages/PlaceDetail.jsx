import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

const places = [
  {
    id: 1,
    name: "France",
    flag: "🇫🇷",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop",
    desc: "Experience the romance of Paris, rich art, and fine cuisine.",
    cities: ["Paris", "Lyon", "Nice"],
  },
  {
    id: 2,
    name: "Japan",
    flag: "🇯🇵",
    img: "https://www.worldtravelguide.net/wp-content/uploads/2017/03/shu-Japan-Nachisan-Seiganto_189118511-1440x823-1.jpg",
    desc: "From neon Tokyo to Kyoto’s peaceful temples — tradition meets tech.",
    cities: ["Tokyo", "Kyoto", "Osaka"],
  },
  {
    id: 3,
    name: "Italy",
    flag: "🇮🇹",
    img: "https://www.myglobalviewpoint.com/wp-content/uploads/2023/06/venice.png",
    desc: "Discover ancient ruins, breathtaking coastlines, and fine cuisine.",
    cities: ["Rome", "Venice", "Florence"],
  },
  {
    id: 4,
    name: "India",
    flag: "🇮🇳",
    img: "https://adventureswithinreach.com/trip_heros/india.jpg",
    desc: "A vibrant land of colors, festivals, and diverse traditions.",
    cities: ["Delhi", "Mumbai", "Jaipur"],
  },
  {
    id: 5,
    name: "Brazil",
    flag: "🇧🇷",
    img: "https://cdn.cdnparenting.com/articles/2021/10/15124301/421013719.jpg",
    desc: "Famous for Carnival, samba, and the Amazon rainforest.",
    cities: ["Rio de Janeiro", "São Paulo", "Brasília"],
  },
  {
    id: 6,
    name: "South Africa",
    flag: "🇿🇦",
    img: "https://www.tailormadeafrica.com/wp-content/uploads/South-Africa-2.jpeg",
    desc: "Wildlife safaris, coastlines, and a mix of vibrant cultures.",
    cities: ["Cape Town", "Johannesburg", "Durban"],
  },
];

export default function PlaceDetail() {
  const { id } = useParams();
  const place = places.find((p) => p.id === parseInt(id));
  const [showCities, setShowCities] = useState(false);
  const [selectedCity, setSelectedCity] = useState("");
  const [booking, setBooking] = useState({ name: "", email: "", date: "" });
  const [confirmation, setConfirmation] = useState("");

  if (!place) {
    return (
      <div className="container text-center py-8">
        <h2 className="text-2xl font-semibold mb-4">Place not found</h2>
        <Link to="/places" className="text-teal-600 hover:underline">
          ← Back to Places
        </Link>
      </div>
    );
  }

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!selectedCity) {
      alert("Please select a city!");
      return;
    }
    setConfirmation(
      `✅ Booking confirmed for ${selectedCity}, ${place.name} on ${booking.date}.`
    );
    setBooking({ name: "", email: "", date: "" });
  };

  return (
    <section className="container py-8">
      <Link to="/places" className="text-teal-600 hover:underline mb-4 inline-block">
        ← Back to Places
      </Link>

      <div className="card p-6">
        <h2 className="text-3xl font-bold mb-4">
          {place.flag} {place.name}
        </h2>
        <img
          src={place.img}
          alt={place.name}
          className="w-full h-64 object-cover rounded-xl mb-4"
        />
        <p className="text-gray-700 text-lg mb-6">{place.desc}</p>

        {/* 🔹 Show Cities Button */}
        <button onClick={() => setShowCities(!showCities)} className="btn">
          {showCities ? "Hide Cities" : "Show Cities"}
        </button>

        {/* 🏙️ City List */}
        {showCities && (
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3">Popular Cities:</h3>
            <div className="flex gap-3 flex-wrap">
              {place.cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2 rounded-full border ${
                    selectedCity === city
                      ? "bg-teal-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-teal-100"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

            {/* 🧾 Booking Form */}
            {selectedCity && (
              <form
                onSubmit={handleBookingSubmit}
                className="mt-6 bg-gray-50 p-4 rounded-lg shadow"
              >
                <h4 className="font-semibold mb-3">
                  Book a trip to {selectedCity}, {place.name}
                </h4>
                <div className="grid gap-3">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={booking.name}
                    onChange={(e) =>
                      setBooking({ ...booking, name: e.target.value })
                    }
                    required
                    className="p-2 border rounded-md"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={booking.email}
                    onChange={(e) =>
                      setBooking({ ...booking, email: e.target.value })
                    }
                    required
                    className="p-2 border rounded-md"
                  />
                  <input
                    type="date"
                    value={booking.date}
                    onChange={(e) =>
                      setBooking({ ...booking, date: e.target.value })
                    }
                    required
                    className="p-2 border rounded-md"
                  />
                  <button type="submit" className="btn">
                    Confirm Booking
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ✅ Confirmation Message */}
        {confirmation && (
          <div className="mt-6 bg-green-100 text-green-700 p-3 rounded-lg">
            {confirmation}
          </div>
        )}
      </div>
    </section>
  );
}
