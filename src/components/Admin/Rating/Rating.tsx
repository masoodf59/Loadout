import React from "react";
import { FaStar } from "react-icons/fa6";

interface AdminRatingProps {
  count?: number;
}

const AdminRating: React.FC<AdminRatingProps> = ({ count = 0 }) => {
  const totalStars = 5;

  return (
    <div className="flex items-center gap-0.5 text-md">
      {Array.from({ length: totalStars }, (_, i) => (
        <FaStar key={i} color={i < count ? "#FFD700" : "#C0C0C0"}  />
      ))}
    </div>
  );
};

export default AdminRating;
