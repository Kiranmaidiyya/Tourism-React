
import { useState, useEffect } from "react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(JSON.parse(localStorage.getItem("bookings") || "[]"));
  }, []);

  const cancelBooking = (id) => {
    const updated = bookings.filter(b => b.id !== id);
    localStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
  };

  return (
    <div className="container card">
      <h2>My Bookings</h2>

      {bookings.length === 0 && <p>No bookings yet.</p>}

      {bookings.map(b => (
        <div key={b.id} className="card" style={{ marginBottom: "20px" }}>
          <h3>{b.type.toUpperCase()} Package</h3>
          <p><strong>Name:</strong> {b.name}</p>
          <p><strong>Email:</strong> {b.email}</p>
          <p><strong>Phone:</strong> {b.phone}</p>
          <p><strong>Date:</strong> {b.date}</p>
          <p><strong>Duration:</strong> 4 Nights / 5 Days</p>
          <p><strong>Total Price:</strong> ₹{b.price}</p>

          <button className="nav-btn logout" onClick={() => cancelBooking(b.id)}>Cancel Booking</button>\n<button className='nav-btn' onClick={() => window.location.href = '/tickets'}>View Ticket</button>
        </div>
      ))}
    </div>
  );
}
