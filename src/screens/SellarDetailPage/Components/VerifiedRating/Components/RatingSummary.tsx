import React from "react";
import RatingStars from "@src/components/RatingStars/RatingStars";

interface RatingSummaryProps {
  rating: number;
  totalReviews: number;
}

const RatingSummary: React.FC<RatingSummaryProps> = ({
  rating,
  totalReviews,
}) => {
  return (
    <div className="mb-4 flex items-center gap-4">
      <p className="text-[60px] font-bold text-gray-900">
        {rating?.toFixed(1) || "0.0"}
      </p>

      <div className="flex flex-col">
        <p className="font-medium text-gray-800">
          {rating?.toFixed(1) || "0.0"} out of 5
        </p>

        <RatingStars value={Number(rating.toFixed(0) || 0)} isDisabled={true} />

        <p className="text-gray-500 text-sm">
          {totalReviews ? totalReviews.toLocaleString() : 0} reviews
        </p>
      </div>
    </div>
  );
};

export default RatingSummary;
