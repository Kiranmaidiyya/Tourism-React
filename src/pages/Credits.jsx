import React from 'react';

const TeamMember = ({ image, name, title, quote }) => (
    <div className="bg-white p-12 rounded-2xl shadow-custom relative overflow-hidden h-full flex flex-col justify-between">
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-24 bg-primary/5"></div>

        <div>
            <h3 className="text-xl font-bold text-gray-400 uppercase tracking-widest mb-10 relative z-10">Meet the Team</h3>

            <div className="relative w-56 h-56 mx-auto mb-8 z-10">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl transform translate-y-4"></div>
                <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-lg backface-hidden"
                    onError={(e) => { e.target.src = 'https://placehold.co/400x400?text=No+Profile' }}
                />
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-2 relative z-10">{name}</h2>
            <p className="text-primary font-bold tracking-wider text-base mb-8 relative z-10">{title}</p>

            <blockquote className="text-gray-600 italic leading-loose text-lg mb-10 relative z-10 px-4">
                "{quote}"
            </blockquote>
        </div>

        <div className="flex justify-center gap-6 relative z-10 mt-auto">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-sm cursor-pointer border border-gray-100">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
            </div>
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-sm cursor-pointer border border-gray-100">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </div>
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-sm cursor-pointer border border-gray-100">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            </div>
        </div>
    </div>
);

export default function Credits() {
    const team = [
        {
            name: "SHAIK AFROZ",
            title: "FOUNDER / CEO",
            image: "/assets/founder.jpg",
            quote: "At Dream Travel, we believe that travel is the only thing you buy that makes you richer. My mission is to help you explore the world's most beautiful destinations with ease and comfort."
        },
        {
            name: "ELIZEBETH",
            title: "HOSPITALITY HEAD",
            image: "/assets/hospitality_head.jpg",
            quote: "My passion is ensuring every journey feels like home. We strive to provide exceptional hospitality and create memories that last a lifetime for every traveler."
        },
        {
            name: "MOUNIKA",
            title: "VOLUNTEER HEAD",
            image: "/assets/volunteer_head.jpg",
            quote: "Volunteering is the heart of our community. I am dedicated to connecting passionate individuals with meaningful opportunities to make a real difference in the world."
        },
        {
            name: "SOUKIANG ELITE",
            title: "GENERAL MANAGER",
            image: "/assets/soukiang_elite.jpg",
            quote: "Leadership is not about being in charge. It is about taking care of those in your charge. I am committed to guiding our team to deliver the best travel experiences for you."
        }
    ];

    return (
        <div className="min-h-screen bg-background py-16 px-6 flex justify-center items-center">
            <div className="container mx-auto max-w-6xl text-center">
                <h1 className="text-4xl font-bold mb-12 text-primary">Credits & Team</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <TeamMember key={index} {...member} />
                    ))}
                </div>
            </div>
        </div>
    );
}
