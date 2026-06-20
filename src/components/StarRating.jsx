import React, { useState } from 'react';

export default function StarRating({ rating = 0, onRate, interactive = false }) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = interactive 
          ? (hoverRating || rating) >= star 
          : rating >= star;

        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            className={`text-xl transition-colors duration-150 ${
              interactive ? 'cursor-pointer hover:scale-110 transform' : 'cursor-default'
            } ${isFilled ? 'text-amber-400' : 'text-gray-600'}`}
            onMouseEnter={() => interactive && setHoverRating(star)}
            onMouseLeave={() => interactive && setHoverRating(0)}
            onClick={() => interactive && onRate && onRate(star)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}