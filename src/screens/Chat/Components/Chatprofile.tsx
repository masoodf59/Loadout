import CommonButton from "@components/Buttons/CommonButton";
import {
  Crown,
  DummyUser,
  Task,
  UserSquare,
  verify,
} from "@components/Global/Icon";
import ReportChatModal from "@components/Modals/ReportChartModal/ReportChatModal";
import RatingStars from "@src/components/RatingStars/RatingStars";
import { getImage } from "@src/utils/GetImageUrl";
import React, { useState } from "react";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { TbAlertHexagon } from "react-icons/tb";
import { Link, useNavigate } from "react-router-dom";

interface SellerProfileProps {
  name: string;
  memberSince: string;
  activePosts: number;
  rating: number;
  profileImg: string;
  isPro: boolean;
  isVerified: boolean;
  userId: number;
}

const Chatprofile: React.FC<SellerProfileProps> = ({
  name,
  profileImg,
  isPro,
  isVerified,
  rating,
  userId,
}) => {
  const navigate = useNavigate();
  const handleListing = () => {
    navigate(`/all-seller-products/${userId}`, { state: userId });
  };
  const handleProfile = () => {
    navigate(`/sellerDetail/${userId}`, { state: userId });
  };

  const [showVerificationModal, setShowVerificationModal] = useState(false);
  return (
    <div className=" flex flex-col flex-wrap gap-4">
      <div className="flex justify-between items-start flex-wrap">
        <div className="flex items-center flex-wrap gap-3 lg:mb-0 mb-5">
          <img
            src={getImage(profileImg, DummyUser)}
            alt={name}
            className="lg:w-[92px] lg:h-[92px] md:w-[65px] md:h-[65px] w-[45px] h-[45px] rounded-full object-cover"
          />
          <div>
            <p className="lg:text-[22px] md:text-[20px] text-[17px] font-bold">
              {name || ""}
            </p>

            {rating > 0 && (
              <span className="flex gap-1">
                <RatingStars
                  value={Math.round(rating)}
                  maxHeight={95}
                  maxWidth={95}
                />

                <p className="text-[14px] text-[#4D4D4D]">
                  ({rating?.toFixed(1) || 0})
                </p>
              </span>
            )}

            <div className="flex lg:flex-row items-center gap-2 mt-1">
              {isPro && (
                <span className="bg-[#252525] text-white md:px-2 md:py-1 lg:px-2 lg:py-1 p-1  rounded-[11px] lg:text-[14px] md:text-[14px] text-[12px] flex items-center gap-0.5">
                  <img
                    src={Crown}
                    className="lg:w-5.5 lg:h-5.5 lg:w-5.5 lg:h-5.5 w-5 h-4"
                    alt=""
                  />
                  Pro Seller
                </span>
              )}
              {isVerified && (
                <span className="bg-[#C5F3D2] text-[#252525] md:px-2 md:py-1 lg:px-2 lg:py-1 p-1 rounded-[11px] lg:text-[14px] md:text-[14px] text-[12px] flex gap-0.5">
                  <img
                    src={verify}
                    className="lg:w-5.5 lg:h-5.5 lg:w-5.5 lg:h-5.5 w-5 h-4"
                    alt=""
                  />
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex gap-5 justify-end items-center">
            <div className="text-[14px] flex justify-end gap-2.5">
              <Link
                to=""
                className="flex items-center gap-1 underline hover:text-blue-700"
                onClick={() => {
                  navigate("/sellerReportForm", { state: userId });
                }}
              >
                <TbAlertHexagon size={18} />
                <span className="hover:text-blue-700">Report Seller</span>
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <CommonButton
              label="View Profile"
              onClick={handleProfile}
              left_icon={UserSquare}
              buttonContainerStyle="w-full text-sm text-[#252525] items-center font-medium border border-[#574E35] lg:!py-3 lg:!px-3 !py-1 !px-1"
            />
            <CommonButton
              label="View Listings"
              onClick={handleListing}
              left_icon={Task}
              buttonContainerStyle="w-full text-[#252525] items-center font-semibold bg-[var(--color-bg-yellow)] lg:!py-3 lg:!px-3 !py-1 !px-1"
            />
          </div>
        </div>
      </div>
      <ReportChatModal
        isVisible={showVerificationModal}
        onClose={() => setShowVerificationModal(false)}
      />
    </div>
  );
};

export default Chatprofile;
