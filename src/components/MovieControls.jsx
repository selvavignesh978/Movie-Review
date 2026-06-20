import React from 'react';
import { genres } from '../services/movieData';

export default function MovieControls({ 
  searchQuery, setSearchQuery, 
  selectedGenre, setSelectedGenre, 
  sortBy, setSortBy 
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 p-5 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl items-center justify-between">
      <div className="relative w-full md:max-w-md">
        <input
          type="text"
          placeholder="Search films by title keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition shadow-inner"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        <select 
          value={selectedGenre} 
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-300 text-sm shadow-sm cursor-pointer focus:ring-2 focus:ring-indigo-500 focus:outline-none flex-1 md:flex-initial"
        >
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre} Genre</option>
          ))}
        </select>

        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="p-2.5 rounded-xl border border-slate-800 bg-slate-950 text-slate-300 text-sm shadow-sm cursor-pointer focus:ring-2 focus:ring-indigo-500 focus:outline-none flex-1 md:flex-initial"
        >
          <option value="default">Default Arrangement</option>
          <option value="rating">Sort by Rating</option>
          <option value="year">Sort by Year</option>
        </select>
      </div>
    </div>
  );
}