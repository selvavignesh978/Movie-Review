import React, { useState, useMemo } from 'react';
import { initialMovies } from './services/movieData';
import MovieControls from './components/MovieControls';
import MovieCard from './components/MovieCard';
import MovieDetailsModal from './components/MovieDetailsModal';

export default function App() {
  const [moviesList, setMoviesList] = useState(initialMovies);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Safely compute numeric trend averages independently from public text logs
  const getMovieAvg = (movie) => {
    if (!movie.ratings || movie.ratings.length === 0) return 0;
    const total = movie.ratings.reduce((sum, val) => sum + val, 0);
    return parseFloat((total / movie.ratings.length).toFixed(1));
  };

  // State interceptor managing custom comment structures dynamically
  const handleAddRating = (movieId, reviewObj) => {
    setMoviesList(prevMovies => 
      prevMovies.map(movie => {
        if (movie.id === movieId) {
          return {
            ...movie,
            ratings: [...movie.ratings, reviewObj.rating],
            comments: [...(movie.comments || []), reviewObj]
          };
        }
        return movie;
      })
    );
  };

  // Filter and Sort Pipeline
  const processedMovies = useMemo(() => {
    let output = [...moviesList];

    if (selectedGenre !== 'All') {
      output = output.filter(m => m.genre?.trim() === selectedGenre.trim());
    }

    if (searchQuery.trim() !== '') {
      output = output.filter(m => 
        m.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === 'rating') {
      output.sort((a, b) => getMovieAvg(b) - getMovieAvg(a));
    } else if (sortBy === 'year') {
      output.sort((a, b) => b.year - a.year);
    }

    return output;
  }, [moviesList, searchQuery, selectedGenre, sortBy]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="border-b border-slate-900 pb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
              🎬 CineRate Central
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Explore timeless classics, manage criteria parameters, and broadcast public logs.
            </p>
          </div>
          <div className="text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full text-slate-400 font-semibold w-fit">
            Catalog Matches: <span className="text-indigo-400">{processedMovies.length}</span>
          </div>
        </header>

        <MovieControls 
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre}
          sortBy={sortBy} setSortBy={setSortBy}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {processedMovies.map(movie => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              avgRating={getMovieAvg(movie)}
              onSelect={setSelectedMovie}
            />
          ))}
        </div>

        {processedMovies.length === 0 && (
          <div className="text-center py-20 text-slate-500 bg-slate-900/30 border border-dashed border-slate-800 rounded-2xl text-sm">
            No matching motion pictures discovered for this subset filter query.
          </div>
        )}

        {selectedMovie && (
          <MovieDetailsModal 
            movie={moviesList.find(m => m.id === selectedMovie.id)}
            avgRating={getMovieAvg(moviesList.find(m => m.id === selectedMovie.id))}
            onClose={() => setSelectedMovie(null)}
            onUserRate={handleAddRating}
          />
        )}
      </div>
    </div>
  );
}