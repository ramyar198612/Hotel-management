import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import RoomDetails from './pages/RoomDetails';
import Booking from './pages/Booking';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';

// Mock database with individual room allocations and availability states
const INITIAL_ROOMS = [
  { id: 1, roomNo: "101", name: "Deluxe Ocean View", price: 150, image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600", desc: "Wake up to breathtaking views of the ocean. Features a king-sized bed, private balcony, and state-of-the-art amenities.", category: "Deluxe", status: "Available" },
  { id: 2, roomNo: "102", name: "Deluxe Ocean View", price: 150, image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600", desc: "Wake up to breathtaking views of the ocean with a premium balcony configuration.", category: "Deluxe", status: "Available" },
  { id: 3, roomNo: "201", name: "Executive Suite", price: 280, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600", desc: "Perfect for business or absolute luxury. Includes a separate living area, high-speed Wi-Fi, and a complimentary mini-bar.", category: "Suite", status: "Available" },
  { id: 4, roomNo: "301", name: "Family Comfort Room", price: 190, image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=600", desc: "Spacious layout with two queen beds, an entertainment hub, and a child-friendly atmosphere.", category: "Standard", status: "Occupied" }
];

const INITIAL_BOOKINGS = [
  { id: "BKG-9021", guestName: "Jane Doe", roomNo: "301", roomName: "Family Comfort Room", checkIn: "2026-07-01", checkOut: "2026-07-05", totalPaid: 760, paymentMethod: "Card", status: "Confirmed" }
];

export default function App() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [user, setUser] = useState(null);

  const handleLogout = () => setUser(null);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans">
        <Navbar user={user} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home rooms={rooms} />} />
            <Route path="/rooms" element={<Rooms rooms={rooms} />} />
            <Route path="/rooms/:id" element={<RoomDetails rooms={rooms} />} />
            <Route path="/auth" element={<Auth user={user} setUser={setUser} />} />
            
            {/* Protected Booking Route - Updates room availability and booking logs */}
            <Route 
              path="/book/:id" 
              element={user ? <Booking rooms={rooms} setRooms={setRooms} user={user} setBookings={setBookings} /> : <Navigate to="/auth" replace />} 
            />

            <Route 
              path="/admin" 
              element={user && user.role === 'admin' ? <AdminDashboard rooms={rooms} setRooms={setRooms} bookings={bookings} setBookings={setBookings} /> : <Navigate to="/auth" replace />} 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}