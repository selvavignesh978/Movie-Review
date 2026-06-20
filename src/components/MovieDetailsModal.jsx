import React, { useState } from 'react';
import StarRating from './StarRating';
import { Star, MessageSquare, CheckCircle } from 'lucide-react';

export default function MovieDetailsModal({ movie, onClose, onUserRate, avgRating }) {
  const [userRating, setUserRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!movie) return null;

  const totalRatings = movie.ratings?.length || 0;

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (userRating === 0) return;

    // Dispatches structure seamlessly matching global state parameters
    onUserRate(movie.id, {
      rating: userRating,
      text: reviewText.trim() || "Rated cleanly without additional context notes."
    });

    setSubmitted(true);
    setUserRating(0);
    setReviewText('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col md:flex-row">
        
        {/* Absolute Control Triggers */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold w-8 h-8 rounded-full flex items-center justify-center transition-colors z-10 text-xs cursor-pointer"
        >
          ✕
        </button>

        {/* Poster Presentation Frame */}
        <div className="w-full md:w-2/5 bg-slate-950 relative min-h-[320px]">
          <img 
            src={movie.poster} 
            alt={movie.title} 
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600'; }}
          />
        </div>

        {/* Core Profile Sheet details */}
        <div className="p-6 md:w-3/5 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase border border-indigo-500/30">
                {movie.genre}
              </span>
              <span className="text-slate-400 text-xs font-medium">{movie.year}</span>
            </div>
            
            <h2 className="text-2xl font-black text-white tracking-tight m-0">{movie.title}</h2>
            <p className="text-xs text-slate-400 m-0"><strong>Directed by:</strong> {movie.director}</p>
            
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-black tracking-wider text-slate-500">Synopsis</span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic m-0">"{movie.description}"</p>
            </div>

            {/* Input System Hub */}
            <div className="border-t border-slate-800 pt-4 space-y-3">
              <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider m-0">Submit Evaluation</h3>
              
              {submitted && (
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-2.5 rounded-xl flex items-center gap-2 animate-fadeIn">
                  <CheckCircle className="w-4 h-4" /> Log published to database stream successfully!
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-3">
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Select Score:</span>
                  <StarRating interactive={true} rating={userRating} onRate={setUserRating} />
                </div>

                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Type your public long-form cinema evaluation logs here..."
                  rows={3}
                  className="w-full p-3 bg-slate-950 border border-slate-850 text-slate-200 placeholder-slate-600 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
                />

                <button
                  type="submit"
                  disabled={userRating === 0}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-850 disabled:text-slate-600 text-white font-bold text-xs uppercase tracking-widest py-2.5 rounded-xl transition cursor-pointer shadow-md"
                >
                  Publish Log Entry
                </button>
              </form>
            </div>

            {/* Real-time Text Logs Loop Layer */}
            <div className="border-t border-slate-800 pt-4 space-y-3">
              <h3 className="text-xs font-black uppercase text-slate-400 tracking-wider m-0 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-indigo-400" /> Public Logs Feed ({movie.comments?.length || 0})
              </h3>
              
              <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-none">
                {!movie.comments || movie.comments.length === 0 ? (
                  <p className="text-xs text-slate-500 italic m-0 text-center py-2">No written reviews yet. Be the first to publish details.</p>
                ) : (
                  movie.comments.map((rev, idx) => (
                    <div key={idx} className="bg-slate-950/60 border border-slate-850 p-3 rounded-xl space-y-1.5 text-xs">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-amber-400 font-bold">★ {rev.rating} / 5</span>
                        <span className="text-slate-500 font-semibold tracking-wider uppercase">Viewer #{idx + 102}</span>
                      </div>
                      <p className="text-slate-300 m-0 leading-relaxed pr-1">{rev.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}