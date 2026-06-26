import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Auth({ user, setUser }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('guest'); // Access tier: guest | admin
  const navigate = useNavigate();

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setUser({ name: name || email.split('@')[0], email, role });
    navigate(role === 'admin' ? '/admin' : '/rooms');
  };

  return (
    <div className="max-w-md mx-auto my-16 px-4">
      {/* Quick Demo Assist Banner */}
      <div className="bg-slate-800 text-white text-xs p-3 rounded-t-xl border-b border-slate-700 font-mono">
        💡 <span className="font-bold text-amber-400">Developer Toggle:</span> Adjust the "Account Access Tier" selector below to switch between standard client operations and the complete **Admin Reports Dashboard**.
      </div>
      <div className="bg-white p-8 rounded-b-xl shadow-md border border-slate-100">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isLoginView ? "PMS Authorization Console" : "Create Core Identity Matrix"}
        </h2>
        
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {!isLoginView && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Legal Name</label>
              <input required type="text" className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-amber-500 focus:outline-none" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Doe" />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Node Address</label>
            <input required type="email" className="w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-amber-500 focus:outline-none" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@grandvista.internal" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Account Access Tier</label>
            <select className="w-full border border-slate-300 rounded p-2 bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none" value={role} onChange={e => setRole(e.target.value)}>
              <option value="guest">Standard Customer (Guest Access)</option>
              <option value="admin">Hotel Operations Manager (Admin Access)</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded mt-2 transition shadow">
            {isLoginView ? "Authenticate Identity" : "Commit Registration"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          <button onClick={() => setIsLoginView(!isLoginView)} className="text-amber-600 font-semibold hover:underline bg-transparent border-none cursor-pointer">
            {isLoginView ? "Switch to Registration Mode" : "Switch to Direct Authorization System"}
          </button>
        </div>
      </div>
    </div>
  );
}