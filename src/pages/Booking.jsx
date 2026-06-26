import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function Booking({ rooms, setRooms, user, setBookings }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = rooms.find(r => r.id === parseInt(id));

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [paymentType, setPaymentType] = useState('Card');
  const [totalCost, setTotalCost] = useState(0);
  const [nights, setNights] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [invoiceId, setInvoiceId] = useState('');

  useEffect(() => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const differenceTime = end.getTime() - start.getTime();
      const calculatedNights = Math.ceil(differenceTime / (1000 * 60 * 60 * 24));
      
      if (calculatedNights > 0 && room) {
        setNights(calculatedNights);
        setTotalCost(calculatedNights * room.price);
      } else {
        setNights(0);
        setTotalCost(0);
      }
    }
  }, [checkIn, checkOut, room]);

  if (!room) return <div className="text-center py-20 text-sm">Target accommodation node invalid.</div>;
  if (room.status !== 'Available') return <div className="text-center py-20 text-sm text-red-500">Error: This room was just booked by another user.</div>;

  const handleBookingExecution = (e) => {
    e.preventDefault();
    if (nights <= 0) return alert("Check-out date configuration mismatch.");

    const generatedId = "BKG-" + Math.floor(1000 + Math.random() * 9000);
    setInvoiceId(generatedId);

    // 1. Commit new transaction logs to central ledger
    const bookingPayload = {
      id: generatedId,
      guestName: user.name,
      roomNo: room.roomNo,
      roomName: room.name,
      checkIn,
      checkOut,
      totalPaid: totalCost,
      paymentMethod: paymentType,
      status: "Confirmed"
    };
    setBookings(prev => [bookingPayload, ...prev]);

    // 2. Functional Mutation: Transition Room Availability status immediately to 'Occupied'
    setRooms(prevRooms => 
      prevRooms.map(r => r.id === room.id ? { ...r, status: "Occupied" } : r)
    );

    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto my-12 bg-white p-8 rounded-xl shadow-xl border border-slate-200 font-mono text-sm">
        <div className="text-center border-b border-dashed border-slate-300 pb-4 mb-4">
          <h2 className="text-xl font-bold tracking-wider text-slate-900">GRAND VISTA REGISTRATION INVOICE</h2>
          <p className="text-xs text-slate-400 mt-0.5">PASSED RECOGNITION ID: {invoiceId}</p>
        </div>
        <div className="space-y-2 mb-6">
          <p><span className="text-slate-400">CUSTOMER ATTESTATION:</span> {user.name}</p>
          <p><span className="text-slate-400">ASSIGNED UNIT NO:</span> <span className="bg-slate-900 text-amber-400 px-1.5 py-0.5 rounded font-bold text-xs">ROOM {room.roomNo}</span></p>
          <p><span className="text-slate-400">UNIT PROFILE TIER:</span> {room.name} ({room.category})</p>
          <p><span className="text-slate-400">RESERVATION MATRIX:</span> {checkIn} to {checkOut} ({nights} Nights)</p>
          <p><span className="text-slate-400">BILLING PROCESS TYPE:</span> {paymentType}</p>
        </div>
        <div className="border-t border-b border-dashed border-slate-300 py-3 flex justify-between items-center mb-6">
          <span className="font-bold text-slate-700">TOTAL COST BALANCES SETTLED:</span>
          <span className="text-xl font-black text-emerald-600">${totalCost}.00</span>
        </div>
        <div className="bg-emerald-50 text-emerald-800 p-3 rounded border border-emerald-100 text-center text-xs font-sans mb-6">
          🎉 Room {room.roomNo} is officially locked for your arrival. Your physical keys are generated.
        </div>
        <button onClick={() => navigate('/rooms')} className="w-full bg-slate-900 text-white font-sans py-2.5 rounded hover:bg-slate-800 transition text-center font-semibold">
          Return to Matrix Board
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Secure Direct Checkout</h1>
            <p className="text-xs text-slate-400">{room.name}</p>
          </div>
          <span className="bg-amber-100 text-amber-800 font-mono font-bold text-sm px-2.5 py-1 rounded">No. {room.roomNo}</span>
        </div>
        
        <form onSubmit={handleBookingExecution} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Check-In</label>
              <input required type="date" className="w-full border border-slate-300 rounded p-2 text-xs focus:ring-2 focus:ring-amber-500" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Check-Out</label>
              <input required type="date" className="w-full border border-slate-300 rounded p-2 text-xs focus:ring-2 focus:ring-amber-500" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Payment Route</label>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setPaymentType('Card')} className={`p-2 text-xs font-medium border rounded text-center ${paymentType === 'Card' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'}`}>💳 Online Card</button>
              <button type="button" onClick={() => setPaymentType('Counter')} className={`p-2 text-xs font-medium border rounded text-center ${paymentType === 'Counter' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'}`}>🏨 Pay at Desk</button>
            </div>
          </div>

          {nights > 0 && (
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-500">Duration Statement:</span>
                <span className="font-bold text-slate-800">{nights} Nights</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-200 text-sm font-bold">
                <span>Total Billing:</span>
                <span className="text-emerald-600">${totalCost}.00</span>
              </div>
            </div>
          )}

          <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-2.5 rounded text-sm transition shadow">
            Finalize Room {room.roomNo} Secure Lock
          </button>
        </form>
      </div>
    </div>
  );
}