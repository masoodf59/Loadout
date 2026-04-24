import CommonButton from "@components/Buttons/CommonButton";
import {
  Activeicon,
  Crown,
  DummyUser,
  flag,
  Groupicon,
  Messageicon,
  Ratingicon,
  verify,
} from "@components/Global/Icon";
import { StartChat } from "@src/api/Services/ChatServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import { getImage } from "@src/utils/GetImageUrl";
import { formatDate } from "date-fns";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

type SellerProfileProps = {
  userInfo: any;
};
const SellerProfile: React.FC<SellerProfileProps> = ({ userInfo }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useUserStore();
  const [loading, setLoading] = useState(false);
  console.log(userInfo, "dgjghjkdfhgdfjkghjkdfj");
  const messageClick = async () => {
    try {
      setLoading(true);
      const payload = {
        receiver_id: id,
      };
      const resp = await StartChat(payload);
      if (resp?.success == true) {
        navigate("/chat", { state: { receiverId: Number(id) } });
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" lg:p-4 rounded-lg flex flex-col flex-wrap gap-4  mb-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[32%_53%_15%]">
        <div className="flex items-center gap-3 lg:mb-0 mb-5">
          <img
            src={getImage(userInfo?.image, DummyUser)}
            alt={userInfo?.username}
            className=" w-[80px] h-[80px] lg:w-[99px] lg:h-[99px] rounded-full object-cover"
          />
          <div>
            <h5>{userInfo?.username}</h5>
            <div className="flex flex-wrap gap-2 mt-2">
              {user?.green_subscriptions?.plan?.name === "Pro Seller" && (
                <span className="bg-black text-white px-2 py-1 rounded-10 text-sm flex gap-0.5">
                  <img src={Crown} className="w-5.5 h-5.5" alt="" />
                  Pro Seller
                </span>
              )}
              {user?.is_verified === true && (
                <span className="bg-[#C5F3D2] text-[#252525] px-2 py-1 rounded-10 text-sm flex gap-0.5">
                  <img src={verify} className="w-5.5 h-5.5" alt="" />
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-fit flex lg:flex-row md:flex-row flex-col items-center lg:gap-2 gap-2.5 text-center bg-[#F3EDDB] rounded-16 py-4 px-5 md:mb-0">
          <div className="lg:w-fit w-full flex items-center gap-2 text-center lg:pr-3.5">
            <img src={Groupicon} alt="" className="w-12 h-12" />
            <div>
              <p className="text-[#252525CC]">Member Since</p>
              <h5 className="font-bold">
                {formatDate(userInfo?.created_at, "MM/dd/yyyy")}
              </h5>
            </div>
          </div>
          <div className="lg:w-fit w-full flex items-center gap-2 text-center lg:border-x-2 border-0 lg:px-5 border-white">
            <img src={Activeicon} alt="" className="w-12 h-12" />
            <div>
              <p className="text-[#252525CC]">Active Posts</p>
              <h5 className="font-bold">{userInfo?.postsUsed || 0}</h5>
            </div>
          </div>
          <div className="lg:w-fit w-full flex items-center gap-2 text-center lg:pl-3.5">
            <img src={Ratingicon} alt="" className="w-12 h-12" />
            <div>
              <p className="text-[#252525CC]">Rating</p>
              <h5 className="font-bold">
                {userInfo?.avg_rating?.toFixed(1) || 0}
              </h5>
            </div>
          </div>
        </div>
        <div>
          <div className="text-[14px]">
            {user?.id !== Number(id) && (
              <p
                onClick={() =>
                  navigate("/sellerReportForm", { state: userInfo?.id })
                }
                className="flex gap-1 underline w-full items-center cursor-pointer hover:text-blue-700"
              >
                <img src={flag} alt="" />
                <span className="flex-nowrap font-medium">Report Seller</span>
              </p>
            )}
          </div>
          {user?.id !== Number(id) && (
            <CommonButton
              label="Message Now"
              left_icon={Messageicon}
              onClick={messageClick}
              disabled={loading}
              buttonContainerStyle="w-full text-white items-center font-semibold bg-[#8B6A3A] mt-3 px-3!"
            />
          )}
        </div>
      </div>
      {userInfo?.about_me && (
        <div className="bg-[#E8DDC1] rounded-16 p-5">
          <h4 className="mb-3">About Me</h4>
          <p className="text-[14px]">{userInfo?.about_me}</p>
        </div>
      )}
    </div>
  );
};

export default SellerProfile;
