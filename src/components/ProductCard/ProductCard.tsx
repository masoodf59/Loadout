import {
  Camera,
  Clock,
  Crown,
  DummyUser,
  GBadge,
  PostFallBackImg,
} from "@components/Global/Icon";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { getImage } from "@src/utils/GetImageUrl";
import {
  differenceInDays,
  differenceInMonths,
  formatDistanceToNow,
} from "date-fns";
import { IoLocationOutline } from "react-icons/io5";

import { MdOutlineStarPurple500 } from "react-icons/md";
import { ViewProduct } from "@src/api/Services/ProductServices";
import SellModal from "../Modals/HeaderModal/SellModal";
import useUserStore from "../Store/UseAuthStore";

type ProductCardProps = {
  item: {
    id?: number;
    status?: string;
    is_featured?: boolean;
    liked?: boolean;
    images?: any;
    created_at?: string;
    zip_code?: string;
    category?: { name?: string };
    title?: string | undefined;
    price?: number;
    creator?: {
      image?: string;
      username?: string;
      plan?: string;
      id?: number;
      avg_rating?: number;
      is_verified: boolean;
      green_subscriptions: any;
    };
  };
  containerClass?: string;
};

const ProductCard: React.FC<ProductCardProps> = ({ item, containerClass }) => {
  const isActive = item.status === "active";

  const { isLoggedIn, user } = useUserStore();
  const [sellModal, setSellModal] = useState(false);
  const navigate = useNavigate();
  console.log(item, "djhfgkjdfjgkdfjkl");
  const date = new Date(item?.created_at || "");
  const now = new Date();
  const diffDays = differenceInDays(now, date);
  const diffMonths = differenceInMonths(now, date);

  let displayText = "";
  if (diffDays < 1) {
    displayText = formatDistanceToNow(date, { addSuffix: true })
      .replace("about ", "")
      .replace("less than a minute ago", "just now");
  } else if (diffDays < 30) {
    displayText = `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
  } else {
    displayText = `${diffMonths} month${diffMonths !== 1 ? "s" : ""} ago`;
  }

  const handleNavigateDetail = async (id: any) => {
    const payload = {
      product_id: id,
    };
    navigate(`/singleproductpage/${id}`);
    const resp = await ViewProduct(payload);
  };

  const handleNavigateUserDetail = (uid: any) => {
    if (!isLoggedIn()) {
      setSellModal(true);
      return;
    } else {
      navigate(`/sellerDetail/${uid}`);
    }
  };

  return (
    <div
      className={`rounded-10 overflow-hidden hover:shadow-lg bg-[var(--color-bg-light-brown)] relative h-full ${containerClass} flex flex-col`}
    >
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
      {/* IMAGE */}
      <div className="relative">
        <div className="h-[280px] md:h-[220px] lg:h-[220px]">
          <img
            src={getImage(item?.images?.[0]?.image_url, PostFallBackImg)}
            alt={item?.title}
            className="h-full w-full object-cover cursor-pointer"
            onClick={() => handleNavigateDetail(item?.id)}
          />
        </div>
        {/* Featured Badge */}
        {item?.is_featured && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold px-2 py-1 rounded-8">
            Featured
          </span>
        )}

        {/* Image Count */}
        <div
          className={`absolute flex items-center gap-1 bg-white text-black text-xs px-2 py-1 rounded-8 font-extrabold shadow
            ${isActive ? "bottom-2 left-2.5" : "bottom-2.5 left-2.5"}
          `}
        >
          <img src={Camera} alt="" /> {item?.images?.length}
        </div>
      </div>

      {/* CONTENT SECTION - STRETCHES FULL HEIGHT */}
      <div className="p-3 cursor-pointer flex flex-col h-full">
        <span className="text-xs bg-[#E8DDC1] px-2 py-1 rounded mb-3 inline-block w-fit">
          {item?.category?.name}
        </span>

        {/* Title + Price */}
        <div className="flex justify-between items-center">
          <p className="font-semibold text-xl leading-5 font-khula pr-3">
            {item?.title === undefined
              ? ""
              : item?.title?.length > 20
                ? item?.title.substring(0, 20) + "..."
                : item?.title}
          </p>
          <p className="text-2xl font-bold">
            {" "}
            ${Number(item?.price).toLocaleString()}
          </p>
        </div>

        {/* Creator Info */}
        <div
          className="flex items-center gap-2 mt-2.5"
          onClick={() => handleNavigateUserDetail(item?.creator?.id)}
        >
          <img
            src={getImage(item?.creator?.image ?? "", DummyUser)}
            alt={item?.creator?.username ?? "User"}
            className="rounded-full w-10 h-10 object-cover"
          />

          <div className="text-sm">
            <p className="font-medium text-[17px]">
              {" "}
              {item?.creator?.username === undefined
                ? ""
                : item?.creator?.username?.length > 15
                  ? item?.creator?.username.substring(0, 15) + "..."
                  : item?.creator?.username}
            </p>

            <span className="flex gap-1">
              <MdOutlineStarPurple500 size={17} color="#FBBC04" />
              <p className="text-[14px] text-[#4D4D4D]">
                ({item?.creator?.avg_rating?.toFixed(1) || 0})
              </p>
            </span>
          </div>

          {/* Plan Badge */}
          <div className="ml-auto flex items-center flex-wrap gap-1">
            <span
              className={`flex p-1 rounded-full font-medium text-xs gap-0.5
                ${
                  item?.creator?.green_subscriptions?.plan?.name ===
                  "Pro Seller"
                    ? "bg-[var(--color-dark-grey)] text-white"
                    : ""
                }
                ${
                  item?.creator?.green_subscriptions?.plan?.name ===
                  "Buyer/Casual Seller"
                    ? "bg-white border border-[#0000001A] text-black"
                    : ""
                }
                ${item?.creator?.green_subscriptions?.plan?.name === "Standard Seller" ? "bg-[#FDC700]" : ""}
              `}
            >
              {item?.creator?.green_subscriptions?.plan?.name ===
                "Pro Seller" && <img src={Crown} alt="crown" />}
              {item?.creator?.green_subscriptions?.plan?.name ===
              "Buyer/Casual Seller"
                ? "Buyer/Casual"
                : item?.creator?.green_subscriptions?.plan?.name ===
                    "Standard Seller"
                  ? "Standard"
                  : item?.creator?.green_subscriptions?.plan?.name}
            </span>

            {item?.creator?.is_verified === true && (
              <img src={GBadge} alt="badge" />
            )}
          </div>
        </div>

        {/* FIXED BOTTOM ROW */}
        <div className="mt-auto flex items-center justify-start gap-5 pt-4">
          <div className="flex items-center gap-1 text-[var(--color-dark-grey)]">
            <IoLocationOutline className="w-4 h-4" />
            <p>{item?.zip_code}</p>
          </div>

          <span className="flex items-center gap-1">
            <img src={Clock} alt="clock" className="w-4 h-4" />
            <p className="text-[14px]">{displayText}</p>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
