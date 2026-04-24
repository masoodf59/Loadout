import React from "react";

interface RatingBreakdownProps {
  breakdown: any;
}

const RatingBreakdown: React.FC<RatingBreakdownProps> = (breakdown) => {
  const breakdownArray = Object.entries(breakdown?.breakdown || {})
    .map(([stars, percentage]) => ({
      stars: Number(stars),
      percentage: Number(percentage),
    }))
    .sort((a, b) => b.stars - a.stars);
  return (
    <div>
      {breakdownArray.map((item) => {
        return (
          <div key={item.stars} className="flex items-center gap-2 mb-1">
            <span className="w-12 text-[#252525CC] flex gap-1">
              {item.stars} <p>star</p>
            </span>

            <div className="flex-1 h-2 bg-gray-200 rounded">
              <div
                className="h-2 bg-yellow-400 rounded"
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>

            <span className="w-12 text-gray-600 text-sm">
              {item.percentage}%
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default RatingBreakdown;
