import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Clapperboard } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-black flex items-center gap-2.5 text-indigo-400 no-underline transition hover:text-indigo-300">
          <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
            <Film className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
            CineRate
          </span>
        </Link>
        <div className="text-xs font-semibold bg-slate-800 text-slate-400 px-3 py-1.5 rounded-full border border-slate-700/50 flex items-center gap-1.5">
          <Clapperboard className="w-3.5 h-3.5 text-indigo-400" /> Community Database
        </div>
      </div>
    </nav>
  );
}