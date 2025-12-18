
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import places from "../data/places.json";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const savedTickets = JSON.parse(localStorage.getItem("tickets") || "[]");

    // Enrich tickets with missing titles
    const enrichedTickets = savedTickets.map(ticket => {
      if (!ticket.placeTitle || ticket.placeTitle === "Unknown Place") {
        const place = places.find(p => p.slug === ticket.placeSlug);
        if (place) {
          return { ...ticket, placeTitle: place.title };
        }
      }
      return ticket;
    });

    setTickets(enrichedTickets.reverse()); // Show newest first
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Your Tickets</h1>
          <Link to="/" className="text-primary font-semibold hover:underline">Back Home</Link>
        </div>

        {tickets.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <div className="text-6xl mb-4">🎫</div>
            <h2 className="text-xl font-bold text-gray-700 mb-2">No tickets yet</h2>
            <p className="text-gray-500 mb-6">Book your first dream vacation today!</p>
            <Link to="/places" className="bg-primary text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-primary-hover">
              Explore Places
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {tickets.map((ticket) => (
              <div key={ticket.ticketId} className="bg-white rounded-2xl shadow-custom overflow-hidden border border-gray-100 flex flex-col md:flex-row print:shadow-none print:border-black">
                {/* Left Side (Main Info) */}
                <div className="p-6 md:p-8 flex-1 relative dashed-border-right">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-sm font-bold text-gray-400 tracking-wider uppercase">Destination</h2>
                      <p className="text-3xl font-bold text-primary">{ticket.placeTitle || "Unknown Place"}</p>
                    </div>
                    <div className="text-right">
                      <h2 className="text-sm font-bold text-gray-400 tracking-wider uppercase">Ticket ID</h2>
                      <p className="font-mono text-gray-800">{ticket.ticketId}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase">Passenger</p>
                      <p className="font-semibold text-gray-800">{ticket.name}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase">Date</p>
                      <p className="font-semibold text-gray-800">{ticket.date}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase">Type</p>
                      <p className="font-semibold text-gray-800 capitalize">{ticket.type} ({ticket.nights}N/{ticket.days}D)</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase">Class</p>
                      <p className="font-semibold text-gray-800">Economy</p>
                    </div>
                  </div>
                </div>

                {/* Right Side (Price & Action) */}
                <div className="bg-gray-50 p-6 md:p-8 md:w-48 flex flex-col justify-between items-center text-center border-t md:border-t-0 md:border-l border-gray-100 border-dashed">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">Total Paid</p>
                    <p className="text-2xl font-bold text-gray-800">₹{ticket.price?.toLocaleString()}</p>
                  </div>

                  <div className="my-4">
                    <div className="w-24 h-24 bg-white p-2 mx-auto">
                      {/* Fake QR Code */}
                      <div className="w-full h-full bg-gray-800 opacity-90 pattern-dots"></div>
                    </div>
                  </div>

                  <button
                    onClick={() => window.print()}
                    className="text-xs font-bold text-primary border border-primary px-3 py-1 rounded hover:bg-primary hover:text-white transition-colors print:hidden"
                  >
                    Print Ticket
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .dashed-border-right {
          position: relative;
        }
        @media (min-width: 768px) {
           .dashed-border-right::after {
             content: '';
             position: absolute;
             right: -1px;
             top: 10%;
             bottom: 10%;
             border-left: 2px dashed #e5e7eb;
           }
        }
        .pattern-dots {
           background-image: radial-gradient(currentColor 2px, transparent 2px);
           background-size: 10px 10px;
        }
      `}</style>
    </div>
  );
}
