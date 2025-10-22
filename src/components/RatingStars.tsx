import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  size?: number;
  showNumber?: boolean;
}

export const RatingStars = ({ rating, size = 16, showNumber = true }: RatingStarsProps) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-1">
      <div className="flex" role="img" aria-label={`Rating: ${rating} out of 5 stars`}>
        {[...Array(5)].map((_, i) => {
          const isFilled = i < fullStars;
          const isHalf = i === fullStars && hasHalfStar;
          
          return (
            <div key={i} className="relative">
              <Star
                size={size}
                className={`${
                  isFilled ? "fill-accent text-accent" : "text-muted"
                }`}
              />
              {isHalf && (
                <div className="absolute inset-0 overflow-hidden w-1/2">
                  <Star size={size} className="fill-accent text-accent" />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {showNumber && (
        <span className="text-sm font-medium text-foreground ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};
