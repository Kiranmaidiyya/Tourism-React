import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import places from '../data/places.json';

export default function PlaceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  // Find place data from JSON
  const place = places.find(p => p.slug.toLowerCase() === slug?.toLowerCase());

  if (!place) {
    return <div className="text-center p-20 text-xl text-gray-500">Destination not found. <Link to="/places" className="text-primary underline">Go back</Link></div>;
  }

  const handleBookNow = () => {
    navigate(`/book?place=${place.slug}`);
  };

  return (
    <div className="bg-background min-h-screen py-10">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-6">
          <Link
            to="/places"
            className="inline-flex items-center text-primary font-semibold hover:underline"
          >
            ← Back to Places
          </Link>
        </div>

        {/* Header Section */}
        <div className="relative h-96 rounded-2xl overflow-hidden shadow-custom mb-10">
          <img src={place.image} alt={place.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-5xl font-bold text-white drop-shadow-md">{place.title}</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-custom">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">About {place.title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {place.description}
              </p>

              {/* Dynamic HTML Content removed as it contained broken legacy images.
                  The "About" section and "Places to Go" list below provide the complete information.
               */}

              {/* Travel Info Section */}
              {place.placesToVisit && place.placesToVisit.length > 0 && (
                <div className="mt-10 pt-6 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-gray-500 font-semibold mb-1">Travel info</h3>
                      <h2 className="text-2xl font-bold text-gray-800">Places to Go</h2>
                    </div>
                    <span className="text-primary font-semibold hover:underline cursor-pointer">visit &gt;</span>
                  </div>

                  <div className="space-y-6">
                    {place.placesToVisit.map((item, index) => (
                      <div key={index} className="flex gap-4 group">
                        {/* Image */}
                        <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 backface-hidden"
                            onError={(e) => { e.target.src = 'https://placehold.co/300x300?text=No+Image' }}
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 py-1">
                          <h4 className="text-lg font-bold text-gray-800 mb-1">{item.title}</h4>
                          <p className="text-gray-500 text-sm mb-2">{item.duration} • {item.location}</p>

                          <p className="font-semibold text-gray-700 text-sm mb-2 opacity-90">{item.title}</p>

                          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-2">
                            <span className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <svg key={i} className={`w-4 h-4 ${i < Math.floor(item.rating) ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </span>
                            <span>({item.reviews}+ reviews)</span>
                            {item.price > 0 && <span className="font-semibold text-gray-800">₹{item.price.toLocaleString()} and up</span>}
                          </div>

                          {item.tags && (
                            <div className="text-gray-500 text-xs flex gap-2">
                              {item.tags.map(tag => (
                                <span key={tag}>• {tag}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar / Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-custom sticky top-24">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Trip Details</h3>
              <p className="text-gray-500 mb-6">5 Days / 4 Nights</p>

              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-600">Starting from</span>
                <span className="text-2xl font-bold text-primary">₹{place.basePrice.toLocaleString()}</span>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full bg-primary hover:bg-primary-hover text-white text-lg font-bold py-3 px-6 rounded-lg shadow-md transition-all transform active:scale-95"
              >
                Book This Trip
              </button>

              <div className="mt-4 text-sm text-gray-400 text-center">
                *Prices may vary based on package selection
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
