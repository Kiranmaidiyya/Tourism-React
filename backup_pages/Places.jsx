import React from "react";
import { Link } from "react-router-dom";

const places = [
  { id: 1, name: "France", flag: "🇫🇷", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop", desc: "Experience the romance of Paris, rich art, and fine cuisine." },
  { id: 2, name: "Japan", flag: "🇯🇵", img: "https://www.worldtravelguide.net/wp-content/uploads/2017/03/shu-Japan-Nachisan-Seiganto_189118511-1440x823-1.jpg", desc: "From neon Tokyo to Kyoto’s peaceful temples — tradition meets tech." },
  { id: 3, name: "Italy", flag: "🇮🇹", img: "https://www.myglobalviewpoint.com/wp-content/uploads/2023/06/venice.png", desc: "Discover ancient ruins, breathtaking coastlines, and fine cuisine." },
  { id: 4, name: "India", flag: "🇮🇳", img: "https://adventureswithinreach.com/trip_heros/india.jpg", desc: "A vibrant land of colors, festivals, and diverse traditions." },
  { id: 5, name: "Brazil", flag: "🇧🇷", img: "https://cdn.cdnparenting.com/articles/2021/10/15124301/421013719.jpg", desc: "Famous for Carnival, samba, and the Amazon rainforest." },
  { id: 6, name: "South Africa", flag: "🇿🇦", img: "https://www.tailormadeafrica.com/wp-content/uploads/South-Africa-2.jpeg", desc: "Wildlife safaris, coastlines, and a mix of vibrant cultures." }
];

export default function Places() {
  return (
    <section className="container places">
      <h1 className="places-title">🌍 Explore Countries</h1>
      <div className="grid">
        {places.map((place) => (
          <div className="card place-card" key={place.id}>
            <div className="img-container">
              <img src={place.img} alt={place.name} className="place-img" />
              <div className="overlay">
                <Link to={`/places/${place.id}`} className="overlay-btn">Learn More →</Link>
              </div>
            </div>
            <div className="info">
              <h3>{place.flag} {place.name}</h3>
              <p>{place.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
