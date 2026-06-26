import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Rooms({ rooms }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) || room.roomNo.includes(searchTerm);
    const matchesCategory = categoryFilter === 'All' || room.category === categoryFilter;
    const matchesAvailability = availabilityFilter === 'All' || room.status === availabilityFilter;
    return matchesSearch && matchesCategory && matchesAvailability;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2 text-center">Room Inventory Directory</h1>
      <p className="text-slate-500 text-center mb-8">Real-time availability monitoring system.</p>
      
      {/* Filtering Engine Console */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input 
            type="text" 
            placeholder="Search by Room No. or Type (e.g. 101, Deluxe)..." 
            className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 md:w-96">
          <select 
            className="w-full border border-slate-300 rounded-lg p-2.5 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Tiers</option>
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Suite">Suite</option>
          </select>
          <select 
            className="w-full border border-slate-300 rounded-lg p-2.5 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available Only</option>
            <option value="Occupied">Occupied</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Grid List rendering updated status metrics */}
      <div className="space-y-6">
        {filteredRooms.map(room => (
          <div key={room.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row">
            <img src={room.image} alt={room.name} className="md:w-1/3 h-52 md:h-auto object-cover" />
            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="bg-slate-900 text-amber-400 text-xs font-mono px-2 py-0.5 rounded font-bold">ROOM {room.roomNo}</span>
                      <h2 className="text-xl font-bold text-slate-900">{room.name}</h2>
                    </div>
                    <span className="inline-block text-xs font-medium text-slate-400 mt-1">{room.category} Class Asset</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-slate-900">${room.price} <span className="text-xs font-normal text-slate-400">/night</span></span>
                    <span className={`block text-xs font-bold mt-1 uppercase ${room.status === 'Available' ? 'text-emerald-600' : 'text-rose-500'}`}>{room.status}</span>
                  </div>
                </div>
                <p className="text-slate-600 text-sm mt-3 line-clamp-2">{room.desc}</p>
              </div>
              <div className="flex space-x-4 mt-6">
                <Link to={`/rooms/${room.id}`} className="flex-1 text-center bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 rounded text-sm transition">
                  Specifications
                </Link>
                <Link 
                  to={room.status === 'Available' ? `/book/${room.id}` : '#'} 
                  className={`flex-1 text-center font-semibold py-2 rounded text-sm transition ${room.status === 'Available' ? 'bg-amber-500 hover:bg-amber-600 text-slate-900 shadow-sm' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                >
                  {room.status === 'Available' ? 'Instant Book' : 'Unavailable'}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}