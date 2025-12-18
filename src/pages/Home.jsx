import { Link } from 'react-router-dom';
import places from '../data/places.json';

export default function Home() {
    const featuredPlaces = places.slice(0, 3); // Show first 3 places

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[600px] flex items-center justify-center text-center text-white">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80")' }}
                >
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
                </div>

                <div className="relative z-10 px-6 max-w-4xl mx-auto animate-fade-in-up">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-lg">
                        Discover Your Next <span className="text-primary-light">Adventure</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 text-gray-100 font-light drop-shadow-md">
                        Explore the world's most breathtaking destinations with Dream Travel.
                    </p>
                    <Link
                        to="/places"
                        className="bg-primary hover:bg-primary-hover text-white text-lg font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-primary/50"
                    >
                        Start Exploring
                    </Link>
                </div>
            </div>

            {/* Featured Destinations */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Destinations</h2>
                            <p className="text-gray-500 text-lg">Curated spots for your bucket list.</p>
                        </div>
                        <Link to="/places" className="text-primary font-semibold hover:underline hidden md:block">
                            View all destinations &rarr;
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredPlaces.map((place) => (
                            <Link
                                key={place.slug}
                                to={`/places/${place.slug}`}
                                className="group relative h-96 rounded-2xl overflow-hidden shadow-custom hover:shadow-custom-hover transition-all duration-300"
                            >
                                <img
                                    src={place.image}
                                    alt={place.title}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 backface-hidden"
                                    onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=No+Image' }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end backface-hidden">
                                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-light transition-colors">
                                        {place.title}
                                    </h3>
                                    <p className="text-gray-200 line-clamp-2 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                        {place.excerpt}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Link to="/places" className="text-primary font-semibold hover:underline">
                            View all destinations &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-primary py-20 text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to plan your trip?</h2>
                    <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                        Join thousands of travelers who have found their dream vacation with us.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/book"
                            className="bg-white text-primary font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-md"
                        >
                            Book Now
                        </Link>
                        <Link
                            to="/places"
                            className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white/10 transition-colors"
                        >
                            Browse Places
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
