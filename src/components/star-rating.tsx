import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  rating: number;
  className?: string;
  starClassName?: string;
};

export default function StarRating({ rating, className, starClassName }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array(fullStars)
        .fill(0)
        .map((_, i) => (
          <Star key={`full-${i}`} className={cn("h-5 w-5 fill-yellow-400 text-yellow-400", starClassName)} />
        ))}
      {halfStar && <StarHalf className={cn("h-5 w-5 fill-yellow-400 text-yellow-400", starClassName)} />}
      {Array(emptyStars)
        .fill(0)
        .map((_, i) => (
          <Star key={`empty-${i}`} className={cn("h-5 w-5 text-gray-300", starClassName)} />
        ))}
    </div>
  );
}
