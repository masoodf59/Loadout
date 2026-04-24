import {
  Camera,
  Clock,
  Crown,
  DummyUser,
  GBadge,
  heart,
  heartFilled,
  PostFallBackImg,
} from "@components/Global/Icon";
import { getImage } from "@src/utils/GetImageUrl";
import { IoLocationOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { ReactSVG } from "react-svg";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { ViewProduct } from "@src/api/Services/ProductServices";
import SellModal from "../Modals/HeaderModal/SellModal";
import { useState } from "react";
import useUserStore from "../Store/UseAuthStore";

type SavedProductCardProps = {
  item: {
    id: number;
    is_featured: boolean;
    image: string;
    imagesCount: number;
    images?: any;
    avg_rating?: number;
    like?: boolean;
    zip_code?: string;
    category: { name: string };
    title: string;
    price: number;
    creator: {
      image: string;
      username: string;
      avg_rating: number;
      plan: string;
      green_subscriptions: any;
      is_verified: boolean;
    };
    location: string;
    created_at: string;
  };
  containerClass?: string;
  handleUpdateStatus?: (id: number | undefined) => void;
};

const SavedProductCard: React.FC<SavedProductCardProps> = ({
  item,
  containerClass,
  handleUpdateStatus,
}) => {
  const { isLoggedIn, user } = useUserStore();
  const navigate = useNavigate();
  const [sellModal, setSellModal] = useState(false);
  // TIME FORMAT
  const date = new Date(item?.created_at);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);
  const diffMonths = Math.floor(diffDays / 30);
  console.log(item, "jkdhfgkhdfkgjfdjk");
  let displayText = "";

  if (diffHours < 1) {
    displayText = "just now";
  } else if (diffHours < 24) {
    displayText = `${diffHours}h ago`; // hours short
  } else if (diffDays < 30) {
    displayText = `${diffDays}d ago`; // days short
  } else {
    displayText = `${diffMonths}m ago`; // months short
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
      className={`rounded-xl overflow-hidden hover:shadow-lg bg-[var(--color-bg-light-brown)] 
        flex flex-col ${containerClass}`}
    >
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
      <div className="relative cursor-pointer">
        <div className="h-[280px] md:h-[220px] lg:h-[220px]">
          <img
            src={getImage(item?.images?.[0]?.image_url, PostFallBackImg)}
            alt={item.title}
            className="h-full w-full object-cover cursor-pointer"
            onClick={() => handleNavigateDetail(item?.id)}
          />
        </div>
        {item?.is_featured && (
          <span className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded">
            Featured
          </span>
        )}
        <div
          className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md"
          onClick={() => handleUpdateStatus?.(item?.id)}
        >
          <ReactSVG
            src={item?.like === false ? heart : heartFilled}
            className="cursor-pointer rounded-full p-1"
          />
        </div>
        <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-white text-black text-xs px-2 py-1 rounded shadow-md font-medium">
          <img src={Camera} alt="camera" className="w-4 h-4" />
          {item?.images?.length}
        </div>
      </div>
      <div className="p-3 flex flex-col h-full">
        <span className="text-sm bg-[#E8DDC1] px-2 py-1 w-fit rounded mb-2 inline-block">
          {item?.category?.name}
        </span>

        <div className="flex justify-between items-center">
          <p className="font-semibold text-xl font-khula leading-5 pr-2">
            {item?.title === undefined
              ? ""
              : item?.title?.length > 20
                ? item?.title.substring(0, 20) + "..."
                : item?.title}
          </p>
          <p className="!text-2xl font-bold">
            ${Number(item?.price).toLocaleString()}
          </p>
        </div>

        {/* USER AREA */}
        <div
          className="flex items-center gap-2 mt-1.5 cursor-pointer"
          onClick={() => handleNavigateUserDetail(item?.creator?.id)}
        >
          <img
            src={getImage(item?.creator?.image, DummyUser)}
            alt=""
            className="rounded-full w-10 h-10"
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

            <div className="flex items-center gap-1 text-[#4D4D4D] text-[14px]">
              <MdOutlineStarPurple500 size={17} color="#FBBC04" />
              <p>({item?.creator?.avg_rating?.toFixed(1)})</p>
            </div>
          </div>

          {/* PLAN TAG */}
          <div className="ml-auto flex items-center gap-1">
            <span
              className={`flex p-1 rounded-full text-xs font-medium gap-0.5
                ${
                  item?.creator?.green_subscriptions?.plan?.name ===
                  "Pro Seller"
                    ? "bg-[var(--color-dark-grey)] text-white"
                    : ""
                }
                ${
                  ["Buyer/Casual Seller"].includes(
                    item?.creator?.green_subscriptions?.plan?.name,
                  )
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

        {/* BOTTOM FIXED ROW — LOCATION + TIME */}
        <div className="mt-auto flex items-center justify-start gap-5 pt-2">
          <div className="flex items-center gap-1 text-[var(--color-dark-grey)]">
            <IoLocationOutline className="w-3.5 h-3.5" />
            <p>{item?.zip_code}</p>
          </div>

          <span className="flex items-center gap-1 ">
            <img src={Clock} alt="clock" className="w-3.5 h-3.5" />
            <p className="text-[14px]">{displayText}</p>
          </span>
        </div>
      </div>
    </div>
  );
};

export default SavedProductCard;
