import React from "react";
import RatingItem from "./RatingItem";

interface RecentRatingsProps {
  reviews: {
    id: number;
    name: string;
    avatar?: string;
    isPro: boolean;
    isVerified: boolean;
    stars: number;
    reviewCount: number;
  }[];
}

const RecentRatings: React.FC<RecentRatingsProps> = ({ reviews }) => {
  return (
    <div>
      <h3 className="font-bold mb-4">Recent Ratings</h3>
      {reviews.map((review) => (
        <RatingItem key={review.id} {...review} />
      ))}
    </div>
  );
};

export default RecentRatings;
