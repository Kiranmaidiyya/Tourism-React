import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Home from "./pages/Home";
import Places from "./pages/Places";
import PlaceDetail from "./pages/PlaceDetail";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Tickets from "./pages/Tickets";
import Footer from "./components/Footer";
import Credits from "./pages/Credits";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/places" element={<Places />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/places/:slug" element={<PlaceDetail />} />
        <Route path="/enak/*" element={<Home />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path='/tickets' element={<Tickets />} />
        <Route path='/credits' element={<Credits />} />
      </Routes>
      <Footer />
    </div >
  );
}
