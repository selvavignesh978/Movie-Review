import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Users, Award, CheckCircle, MessageSquare } from 'lucide-react';

export default function MovieDetails({ movies, onAddRating }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Local Form Interactivity States
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Retrieve contextual target record
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4 flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-slate-200">Movie Record Not Found</h2>
        <button 
          onClick={() => navigate('/')} 
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition w-fit mx-auto"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Calculate Real-time Average metrics safely
  const totalRatings = movie.ratings?.length || 0;
  const averageRating = totalRatings 
    ? (movie.ratings.reduce((a, b) => a + b, 0) / totalRatings).toFixed(1) 
    : "0.0";

  // Dispatch payloads seamlessly to App state orchestrator
  const handleRatingSubmit = (e) => {
    e.preventDefault();
    if (userRating === 0) return;

    // Package explicit tracking metrics inside a public object
    onAddRating(movie.id, {
      rating: userRating,
      text: reviewText.trim() || "Rated without comments."
    });

    setSubmitted(true);
    setUserRating(0);
    setReviewText('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1 flex flex-col justify-center animate-fadeIn">
      <button 
        onClick={() => navigate(-1)} 
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400 transition font-medium bg-transparent border-none cursor-pointer self-start"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      {/* Main Feature Layout Block */}
      <div className="bg-slate-900 border border-slate-850 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8 items-start">
        
        {/* Left Side Visual Frame */}
        <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-slate-950 border border-slate-800 shadow-inner">
          <img 
            src={movie.poster} 
            alt={movie.title} 
            className="w-full h-full object-cover" 
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600'; }}
          />
          <div className="absolute bottom-4 left-4 bg-slate-950/90 backdrop-blur-md border border-slate-800 text-amber-400 font-black px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xl text-sm">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> Avg: {averageRating} ({totalRatings} votes)
          </div>
        </div>

        {/* Right Side Metadata Track */}
        <div className="flex flex-col space-y-5">
          <div className="space-y-3">
            <span className="inline-flex text-xs font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-md border border-indigo-500/20">
              {movie.genre}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight m-0 text-white">
              {movie.title}
            </h1>
            <p className="text-sm text-slate-400 font-medium m-0 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-indigo-400" /> Directed by {movie.director} &bull; Released {movie.year}
            </p>
          </div>

          <div className="border-t border-slate-800 pt-4 space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 m-0">Synopsis</h3>
            <p className="text-sm text-slate-300 leading-relaxed m-0">{movie.description}</p>
          </div>

          <div className="border-t border-slate-800 pt-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 m-0 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Core Cast
            </h3>
            <div className="flex flex-wrap gap-2">
              {movie.cast.map((actor, idx) => (
                <span key={idx} className="text-xs font-medium px-2.5 py-1 bg-slate-950 border border-slate-850 rounded-lg text-slate-300">
                  {actor}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive User Assessment Input Hub */}
          <div className="border-t border-slate-800 pt-4 space-y-4 bg-slate-950/40 p-4 rounded-2xl border border-slate-850/60">
            <h3 className="text-sm font-bold tracking-tight text-slate-200 m-0">
              Submit Your Review & Score
            </h3>
            
            {submitted && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-2.5 rounded-xl flex items-center gap-2 transition-all">
                <CheckCircle className="w-4 h-4" /> Review successfully published to community database!
              </div>
            )}

            <form onSubmit={handleRatingSubmit} className="space-y-3">
              {/* Score Selector Elements */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-0.5 transition bg-transparent border-none cursor-pointer transform active:scale-90"
                  >
                    <Star 
                      className={`w-7 h-7 transition-colors duration-150 ${
                        star <= (hoverRating || userRating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Text Review Box Input Area */}
              <div className="space-y-1">
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your detailed thoughts or cinematic analysis here..."
                  rows={3}
                  className="w-full p-3 bg-slate-950 border border-slate-850 text-slate-200 placeholder-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none shadow-inner"
                />
              </div>
              
              <div className="flex justify-end">
                <button 
                  type="submit"
                  disabled={userRating === 0}
                  className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-850 disabled:text-slate-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl transition shadow-md shadow-indigo-600/10 cursor-pointer"
                >
                  Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* --- Public Real-time Feed Logs View --- */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-indigo-400" /> Community Evaluation Feed
        </h2>
        
        <div className="grid grid-cols-1 gap-4">
          {!movie.comments || movie.comments.length === 0 ? (
            <div className="text-center py-8 text-slate-500 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl text-sm">
              No long-form reviews published yet. Be the first to share your opinion!
            </div>
          ) : (
            movie.comments.map((rev, index) => (
              <div 
                key={index} 
                className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex flex-col space-y-2 shadow-sm hover:border-slate-800 transition"
              >
                <div className="flex justify-between items-center">
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">
                    Critic #{index + 101}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed m-0">
                  {rev.text}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}