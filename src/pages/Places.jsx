import React from 'react';
import places from '../data/places.json';
import { Link } from 'react-router-dom';

export default function Places() {
  return (
    <section className="bg-background min-h-screen py-10">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center text-primary mb-12">Explore Destinations</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {places.map(p => (
            <div key={p.slug} className="bg-white rounded-xl shadow-custom hover:shadow-custom-hover transition-all duration-300 overflow-hidden group hover:-translate-y-1">
              <div className="h-56 overflow-hidden bg-gray-100 relative">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 backface-hidden"
                  onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=No+Image' }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300 backface-hidden" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{p.title}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">{p.excerpt}</p>

                <div className="flex justify-between items-center bg-gray-50 p-1 rounded-lg">
                  <Link
                    to={`/places/${p.slug}`}
                    className="flex-1 text-center py-2 text-sm font-semibold text-primary hover:bg-white hover:shadow-sm rounded-md transition-all"
                  >
                    View
                  </Link>
                  <div className="w-px h-6 bg-gray-200" />
                  <Link
                    to="/book"
                    className="flex-1 text-center py-2 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-white hover:shadow-sm rounded-md transition-all"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
