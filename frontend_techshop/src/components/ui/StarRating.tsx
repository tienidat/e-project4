import React from 'react';
import { StarIcon } from 'lucide-react';
interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
  showValue?: boolean;
}
export function StarRating({
  rating,
  maxRating = 5,
  size = 'md',
  interactive = false,
  onRatingChange,
  showValue = false
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  const handleClick = (index: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(index + 1);
    }
  };
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (interactive && onRatingChange && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onRatingChange(index + 1);
    }
  };
  return (
    <div className="flex items-center gap-0.5">
      {Array.from(
        {
          length: maxRating
        },
        (_, index) => {
          const fillPercentage = Math.min(Math.max(rating - index, 0), 1) * 100;
          const isFilled = fillPercentage === 100;
          const isPartial = fillPercentage > 0 && fillPercentage < 100;
          return (
            <button
              key={index}
              type="button"
              onClick={() => handleClick(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              disabled={!interactive}
              className={`relative ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
              aria-label={interactive ? `Đánh giá ${index + 1} sao` : undefined}
              tabIndex={interactive ? 0 : -1}>

              <StarIcon
                className={`${sizeClasses[size]} ${isFilled ? 'text-yellow-400 fill-yellow-400' : isPartial ? 'text-gray-300' : 'text-gray-300'}`} />

              {isPartial &&
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  width: `${fillPercentage}%`
                }}>

                  <StarIcon
                  className={`${sizeClasses[size]} text-yellow-400 fill-yellow-400`} />

                </div>
              }
            </button>);

        }
      )}
      {showValue &&
      <span className="ml-1 text-sm text-gray-600 font-medium">
          {rating.toFixed(1)}
        </span>
      }
    </div>);

}