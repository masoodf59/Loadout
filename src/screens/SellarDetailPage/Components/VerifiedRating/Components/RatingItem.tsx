import { Crown, DummyUser, GBadge } from "@components/Global/Icon";
import { GetRating } from "@src/api/Services/RatingServices";
import RatingStars from "@src/components/RatingStars/RatingStars";
import useUserStore from "@src/components/Store/UseAuthStore";
import { getImage } from "@src/utils/GetImageUrl";
import { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

interface RatingItemProps {
  name: string;
  sellerId?: any;
  userId?: any;
  avatar?: string;
  plan_name?: string;
  is_verified?: boolean;
  stars?: number;
  reviewCount?: number;
  handleUpdate?: () => void;
}

const RatingItem: React.FC<RatingItemProps> = ({
  userId,
  sellerId,
  name,
  avatar,

  stars,
  is_verified,
  plan_name,
  reviewCount,
}) => {
  const [ratingData, setRatingData] = useState<any>(null);
  const navigate = useNavigate();
  const { user } = useUserStore();
  const fetchRating = async () => {
    try {
      const res = await GetRating(sellerId!);
      if (res.success == true) {
        setRatingData(res?.payload);
      }
    } catch (error) {
      throw error;
    }
  };

  const handleNavigateUserDetail = () => {
    navigate(`/sellerDetail/${userId}`);
  };

  useEffect(() => {
    if (sellerId) {
      fetchRating();
    }
  }, [sellerId]);

  return (
    <div className="flex lg:flex-row flex-col justify-between lg:items-center mb-4 ">
      <div className="flex items-center gap-3 justify-between lg:mb-0 mb-2.5">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={handleNavigateUserDetail}
        >
          {avatar ? (
            <img
              src={getImage(avatar, DummyUser)}
              alt={name || "User Avatar"}
              className="w-13 h-13 rounded-full"
            />
          ) : (
            <div className="w-13 h-13 bg-[#EFE7D3] rounded-full flex items-center justify-center">
              {ratingData?.rater?.username}
            </div>
          )}
          <p className="font-medium">{name}</p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex gap-1">
            {plan_name === "Pro Seller" && (
              <span className="bg-black px-2 rounded-full flex gap-0.5 text-white items-center text-sm">
                {" "}
                <img src={Crown} alt="" className="w-4 h-4" />
                Pro
              </span>
            )}
            {is_verified === true && <img src={GBadge} alt="" />}
          </div>
        </div>
      </div>
      <div className="text-black flex items-center gap-1">
        {stars !== undefined && (
          <span className="text-[18px]">
            <RatingStars value={stars} isDisabled={true} />
          </span>
        )}
        ({reviewCount ?? 0})
      </div>
    </div>
  );
};

export default RatingItem;
