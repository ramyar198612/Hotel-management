import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-center text-sm">
      <div className="max-w-6xl mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Grand Vista Management Systems Inc. All architecture arrays committed.</p>
      </div>
    </footer>
  );
}