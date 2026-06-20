import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import { genres } from '../services/movieData'; // Fixed import path path
import { Search, Film } from 'lucide-react';

export default function Home({ movies, onSelectMovie }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeGenre, setActiveCategory] = useState('All');
  const [filteredMovies, setFilteredMovies] = useState(movies);

  useEffect(() => {
    let results = movies;

    if (activeGenre !== 'All') {
      results = results.filter((m) => m.genre?.trim() === activeGenre.trim());
    }
    
    if (searchTerm) {
      results = results.filter((m) =>
        m.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredMovies(results);
  }, [searchTerm, activeGenre, movies]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 pt-4">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white m-0 leading-tight">
          Explore Cinema <span className="text-indigo-400">Reviews</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
          Search catalogs, verify star counts, and leave your personal cinematic evaluation profiles instantaneously.
        </p>
      </div>

      {/* Controls Container */}
      <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between shadow-xl">
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <Search className="h-4 w-4 text-slate-500" />
          </span>
          <input
            type="text"
            placeholder="Search films by title keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-950 text-slate-200 placeholder-slate-500 text-sm shadow-inner transition"
          />
        </div>

        {/* Filter Buttons Layout */}
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <div className="flex gap-1.5">
            {genres.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setActiveCategory(name)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer border shrink-0 ${
                  activeGenre === name
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      {filteredMovies.length === 0 ? (
        <div className="text-center py-20 bg-slate-900 border border-dashed border-slate-800 rounded-2xl w-full max-w-7xl">
          <Film className="w-12 h-12 text-slate-700 mx-auto mb-3" />
          <p className="text-slate-400 text-base font-medium m-0">No movie matches found for your criteria filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-7xl text-slate-900">
          {filteredMovies.map((movie) => {
            const total = movie.ratings?.reduce((sum, val) => sum + val, 0) || 0;
            const avg = movie.ratings?.length ? parseFloat((total / movie.ratings.length).toFixed(1)) : 0;
            
            return (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                avgRating={avg}
                onSelect={onSelectMovie} 
              />
            );
          })}
        </div>
      )}
    </div>
  );
}