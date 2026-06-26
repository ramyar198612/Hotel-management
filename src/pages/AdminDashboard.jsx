import React, { useState } from 'react';

export default function AdminDashboard({ rooms, setRooms, bookings, setBookings }) {
  // Room Management Form State Additions
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomPrice, setNewRoomPrice] = useState('');
  const [newRoomCat, setNewRoomCat] = useState('Standard');

  // Reports Engine Analytical Summaries
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPaid, 0);
  const totalActiveReservations = bookings.length;
  const metricsSuiteCount = rooms.filter(r => r.category === "Suite").length;

  const handleCreateRoom = (e) => {
    e.preventDefault();
    if (!newRoomName || !newRoomPrice) return;

    const addedRoom = {
      id: rooms.length + 1,
      name: newRoomName,
      price: parseInt(newRoomPrice),
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
      desc: "System initialized workspace. Modern infrastructure provisions included standard.",
      category: newRoomCat,
      status: "Available"
    };

    setRooms([...rooms, addedRoom]);
    setNewRoomName('');
    setNewRoomPrice('');
    alert("API Event Mock: Room structure successfully pushed to database array.");
  };

  const toggleRoomStatus = (id) => {
    setRooms(rooms.map(r => r.id === id ? { ...r, status: r.status === 'Available' ? 'Maintenance' : 'Available' } : r));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="border-b border-slate-200 pb-4 mb-8">
        <h1 className="text-3xl font-black text-slate-900">Hotel Operations Management System (HMS)</h1>
        <p className="text-sm text-slate-500">Live operational data logging console.</p>
      </div>

      {/* Reports & Business Analytics Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-slate-900 text-white p-6 rounded-xl shadow-sm">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Gross Revenue Reports</span>
          <h3 className="text-3xl font-mono font-bold mt-1 text-emerald-400">${totalRevenue}.00</h3>
          <p className="text-xs text-slate-400 mt-2">Aggregated from secure billing logs.</p>
        </div>
        <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Active Booking Logs</span>
          <h3 className="text-3xl font-bold mt-1 text-slate-800">{totalActiveReservations} Active</h3>
          <p className="text-xs text-slate-500 mt-2">Operational pipeline distribution.</p>
        </div>
        <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Tracked Asset Directory</span>
          <h3 className="text-3xl font-bold mt-1 text-slate-800">{rooms.length} Active Units</h3>
          <p className="text-xs text-slate-500 mt-2">Inventory composition: {metricsSuiteCount} luxury suites.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Room Management Module */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
          <h2 className="text-lg font-bold mb-4 text-slate-900">Add New Inventory Asset</h2>
          <form onSubmit={handleCreateRoom} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Room Title</label>
              <input required type="text" className="w-full border border-slate-300 rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" placeholder="Penthouse Master Room" value={newRoomName} onChange={e => setNewRoomName(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Base Price / Night ($)</label>
              <input required type="number" className="w-full border border-slate-300 rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" placeholder="350" value={newRoomPrice} onChange={e => setNewRoomPrice(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Inventory Tier Category</label>
              <select className="w-full border border-slate-300 rounded p-2 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-slate-900" value={newRoomCat} onChange={e => setNewRoomCat(e.target.value)}>
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Suite">Suite</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded text-sm transition">
              Commit Room Creation Event
            </button>
          </form>
        </div>

        {/* Operational Lists & Live Data Table View */}
        <div className="lg:col-span-2 space-y-8">
          {/* Booking Logs Table Overview */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
            <h2 className="text-lg font-bold mb-4 text-slate-900">Live API Channel Booking Registry</h2>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 uppercase text-xs">
                  <th className="p-3">Ref ID</th>
                  <th className="p-3">Guest Node</th>
                  <th className="p-3">Room Target</th>
                  <th className="p-3">Timeline</th>
                  <th className="p-3 text-right">Settled Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map(b => (
                  <tr key={b.id} className="hover:bg-slate-50/80">
                    <td className="p-3 font-mono font-bold text-amber-600">{b.id}</td>
                    <td className="p-3 font-medium text-slate-800">{b.guestName}</td>
                    <td className="p-3 text-slate-600">{b.roomName}</td>
                    <td className="p-3 text-xs text-slate-500">{b.checkIn} to {b.checkOut}</td>
                    <td className="p-3 text-right font-bold text-slate-900">${b.totalPaid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Room Asset Modification Board */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-bold mb-4 text-slate-900">Room Status Overrides</h2>
            <div className="space-y-3">
              {rooms.map(r => (
                <div key={r.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-200/60">
                  <div>
                    <p className="font-bold text-sm text-slate-800">{r.name}</p>
                    <p className="text-xs text-slate-400">Base Tier Rate: ${r.price}.00/night</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded uppercase font-bold ${r.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{r.status}</span>
                    <button onClick={() => toggleRoomStatus(r.id)} className="bg-white border border-slate-300 hover:bg-slate-100 px-3 py-1 text-xs rounded shadow-xs font-medium transition">
                      Toggle State
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}