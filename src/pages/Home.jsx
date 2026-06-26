import React from 'react';
import { Link } from 'react-router-dom';

export default function Home({ rooms }) {
  return (
    <div>
      <div className="relative bg-slate-800 text-white py-32 px-4 text-center bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.8)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200')" }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Experience Pure Luxury</h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8">Direct availability tracking, fast booking engine systems, and bespoke holiday configurations.</p>
          <Link to="/rooms" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8 py-3 rounded shadow transition duration-300">
            Search Rooms Now
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Featured Suites</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {rooms.slice(0, 3).map(room => (
            <div key={room.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="relative">
                <img src={room.image} alt={room.name} className="h-56 w-full object-cover" />
                <span className={`absolute top-4 right-4 text-xs font-bold px-2.5 py-1 rounded shadow ${room.status === 'Available' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>{room.status}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{room.name}</h3>
                <p className="text-amber-600 font-semibold mb-4">${room.price} / Night</p>
                <Link to={`/rooms/${room.id}`} className="block text-center border border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white font-medium py-2 rounded transition">
                  More Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}