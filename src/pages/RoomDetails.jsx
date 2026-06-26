import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function RoomDetails({ rooms }) {
  const { id } = useParams();
  const room = rooms.find(r => r.id === parseInt(id));

  if (!room) return <div className="text-center py-20 text-xl font-semibold">Accommodation file not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/rooms" className="text-amber-600 hover:underline mb-6 inline-block">← Back to Selection Matrix</Link>
      <img src={room.image} alt={room.name} className="w-full h-96 object-cover rounded-xl shadow-lg mb-8" />
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold mb-2">{room.name}</h1>
          <p className="text-slate-500 mb-4">Category: <span className="font-semibold text-slate-700">{room.category}</span> | Status: <span className="font-semibold text-emerald-600">{room.status}</span></p>
          <p className="text-slate-600 leading-relaxed mb-6">{room.desc}</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 h-fit text-center">
          <p className="text-sm text-slate-400 uppercase mb-1">Base Rate</p>
          <p className="text-4xl font-black text-slate-900 mb-6">${room.price}<span className="text-sm font-normal text-slate-500">/night</span></p>
          <Link 
            to={room.status === 'Available' ? `/book/${room.id}` : '#'} 
            className={`block w-full font-bold py-3 rounded-lg transition text-center shadow ${room.status === 'Available' ? 'bg-amber-500 hover:bg-amber-600 text-slate-900' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
          >
            {room.status === 'Available' ? 'Reserve This Room' : 'Unavailable'}
          </Link>
        </div>
      </div>
    </div>
  );
}