import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const activeStyle = ({ isActive }) => isActive ? "text-amber-500 font-semibold" : "text-white hover:text-amber-400 transition";

  return (
    <nav className="bg-slate-900 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide text-amber-500">
          GRAND <span className="text-white font-light">VISTA</span>
        </Link>
        
        <div className="flex items-center space-x-6">
          <NavLink to="/" className={activeStyle}>Home</NavLink>
          <NavLink to="/rooms" className={activeStyle}>Rooms</NavLink>
          {user && user.role === 'admin' && (
            <NavLink to="/admin" className="text-red-400 font-semibold hover:text-red-300">Admin Panel</NavLink>
          )}
          
          {user ? (
            <div className="flex items-center space-x-4 border-l border-slate-700 pl-4">
              <span className="text-slate-300 text-sm hidden md:inline">
                [<span className="text-amber-400 uppercase text-xs font-mono">{user.role}</span>] {user.name}
              </span>
              <button onClick={onLogout} className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded transition">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/auth" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold text-sm px-4 py-2 rounded transition">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}