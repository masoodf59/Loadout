import React, { useEffect, useState } from "react";
import RatingSummary from "./Components/RatingSummary";
import RatingBreakdown from "./Components/RatingBreakdown";
import RatingItem from "./Components/RatingItem";
import { GetRating } from "@src/api/Services/RatingServices";
import { NotFound } from "@src/components/Global/Icon";
import { useParams } from "react-router-dom";

const RectangleSkeleton = ({ height = 200, width = "100%" }) => (
  <div
    className="bg-gray-200 animate-pulse rounded-md"
    style={{ height: `${height}px`, width }}
  ></div>
);
interface VerifiedRatingProps {
  RatingModel?: boolean;
  setRatingModel?: () => void;
}

const VerifiedRating: React.FC<VerifiedRatingProps> = ({ RatingModel }) => {
  const { id } = useParams();
  const [ratingData, setRatingData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const fetchRating = async () => {
    try {
      const res = await GetRating(id || "");
      console.log(res, "djhgjkdfhkjghdfjk");
      if (res.success == true) {
        setRatingData(res?.payload);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id || RatingModel == false) {
      fetchRating();
    }
  }, [id, RatingModel]);

  if (loading && !ratingData) return <RectangleSkeleton />;

  return (
    <div className="flex items-start flex-wrap gap-3 !w-full ">
      <div className="bg-[var(--color-bg-light-gray)] p-6 rounded-16 lg:col-span-2 w-full md:w-[39%] lg:w-[38%]">
        <RatingSummary
          rating={ratingData?.avgRating}
          totalReviews={ratingData?.total}
        />
        <RatingBreakdown breakdown={ratingData?.distribution} />
      </div>

      <div className="bg-[var(--color-bg-light-gray)] p-6 rounded-16 lg:col-span-3 w-full md:w-[59%] lg:w-[60%]">
        {ratingData?.recent?.length > 0 ? (
          ratingData?.recent?.map((r: any) => (
            <RatingItem
              key={r.id}
              userId={r?.rater?.id}
              name={r?.rater?.username}
              avatar={r.rater?.image}
              stars={r?.score}
              is_verified={r.is_verified}
              plan_name={r?.green_subscriptions?.plan?.name}
              reviewCount={r?.score}
            />
          ))
        ) : (
          <div className="flex flex-col justify-center items-center my-10">
            <img src={NotFound} alt="" />
            <p className="text-lg text-center text-gray-800 font-medium">
              Reviews Not Found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifiedRating;
