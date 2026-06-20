import React from 'react';

export default function MovieCard({ movie, onSelect, avgRating }) {
  return (
    <div 
      onClick={() => onSelect(movie)}
      className="bg-slate-900 rounded-2xl border border-slate-800/80 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1.5 cursor-pointer flex flex-col overflow-hidden group"
    >
      <div className="relative aspect-[2/3] bg-slate-950 overflow-hidden">
        <img 
          src={movie.poster} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600'; }}
        />
        <div className="absolute top-3 left-3">
          <span className="bg-indigo-600/90 text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider backdrop-blur-sm">
            {movie.genre}
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-white mb-1 line-clamp-1 group-hover:text-indigo-400 transition-colors">
            {movie.title}
          </h3>
          <p className="text-xs text-slate-400 mb-3">{movie.year} • Dir: {movie.director}</p>
        </div>
        
        <div className="pt-3 border-t border-slate-850 flex justify-between items-center text-xs">
          <span className="text-slate-500 truncate max-w-[130px]">
            {movie.cast.slice(0, 2).join(', ')}
          </span>
          <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-md border border-amber-500/20 font-bold">
            <span>★</span>
            <span>{avgRating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}