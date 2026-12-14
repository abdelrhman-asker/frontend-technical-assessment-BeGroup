import { Star } from "lucide-react";

export interface RatingStarsProps {
  rating: number;
}

const STAR_COUNT = 5;
const RATING_FORMATTER = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function RatingStars({ rating }: RatingStarsProps) {
  const normalizedRating = Number.isFinite(rating)
    ? Math.min(Math.max(rating, 0), STAR_COUNT)
    : 0;
  const ratingLabel = RATING_FORMATTER.format(normalizedRating);

  return (
    <div
      aria-label={`${ratingLabel} out of ${STAR_COUNT} stars`}
      className="flex min-w-0 items-center gap-2"
    >
      <div aria-hidden="true" className="flex shrink-0 gap-0.5">
        {Array.from({ length: STAR_COUNT }, (_, index) => {
          const fillPercentage = Math.min(
            Math.max((normalizedRating - index) * 100, 0),
            100,
          );

          return (
            <span key={index} className="relative block size-4">
              <Star
                className="absolute inset-0 text-border"
                size={16}
                strokeWidth={1.5}
              />
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fillPercentage}%` }}
              >
                <Star
                  className="fill-rating text-rating"
                  size={16}
                  strokeWidth={1.5}
                />
              </span>
            </span>
          );
        })}
      </div>
      <span className="whitespace-nowrap text-secondary text-muted-foreground">
        <span className="text-foreground">{ratingLabel}</span>/{STAR_COUNT}
      </span>
    </div>
  );
}
