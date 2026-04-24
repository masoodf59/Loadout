import { useEffect, useState } from "react";
import { FaCrown } from "react-icons/fa";
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";
import MainTitle from "@components/Admin/MainHeading";
import ReportHeading from "../ReportHeading";
import SellerHistory from "@components/Admin/SellerDetail/SellerHistory";
import Actions from "@components/Admin/SellerDetail/Actions";
import JoiningDetail from "@components/Admin/SellerDetail/JoiningDetail";
import SellerlistingsTable from "@components/Admin/SellerDetail/SellerlistingsTable";
import SellerLisitngDetail from "./SellerLisitngDetail";
import ProfileIcon from "../../../../assets/Admin/Icons/profile.svg";
import {
  GetByIdSeller,
  GetProductBySeller,
} from "@src/api/Services/Admin/SellerServices";
import { RiErrorWarningFill, RiErrorWarningLine } from "react-icons/ri";
import { AiFillStop, AiOutlineStop } from "react-icons/ai";
import {
  IoIosCheckmarkCircleOutline,
  IoMdCheckmarkCircle,
} from "react-icons/io";
import { updateUserStatusData } from "@src/api/Services/Admin/ProfileSevices";
import { UserWarn } from "@src/api/Services/Admin/UserServices";
import { toast } from "sonner";
interface SellerProp {
  onBack?: () => void;
  sellerId?: number | string;
}
const SellerReport: React.FC<SellerProp> = ({ onBack, sellerId }) => {
  const [sellerDetail, setSellerDetail] = useState<any>(null);
  const [product, setProduct] = useState([]);
  const FetchSellerDetail = async () => {
    try {
      const payload = {
        sellerId: sellerId || "",
      };
      const resp = await GetByIdSeller(payload);
      if (resp.success == true) {
        setSellerDetail(resp?.payload);
      }
    } catch (error) {}
  };
  const handleBanUser = async () => {
    try {
      const payload = {
        status: "inactive",
      };
      const resp = await updateUserStatusData(sellerId || "", payload);
      if (resp.success == true) {
        toast.success("Account ban successfully");
        FetchSellerDetail();
      }
    } catch (error) {
      throw error;
    }
  };
  const handleWarnUser = async () => {
    try {
      const resp = await UserWarn(sellerId);
      if (resp.success == true) {
        toast.success("User warn successfully");
        FetchSellerDetail();
      }
    } catch (error) {
      throw error;
    }
  };
  const handleActivateUser = async () => {
    try {
      const payload = {
        status: "active",
      };
      const resp = await updateUserStatusData(sellerId || "", payload);
      if (resp.success == true) {
        toast.success("Account activate successfully");
        FetchSellerDetail();
      }
    } catch (error) {
      throw error;
    }
  };

  const actionList: any = [
    {
      label: "Ban user",
      defaultIcon: <AiOutlineStop size={22} />,
      hoverIcon: <AiFillStop size={22} color="red" />,
      hoverColor: "hover:text-red-600",
      onClick: handleBanUser,
    },
    {
      label: "Warn user",
      defaultIcon: <RiErrorWarningLine size={22} />,
      hoverIcon: <RiErrorWarningFill size={22} />,
      hoverColor: "hover:text-yellow-600",
      onClick: handleWarnUser,
    },
    {
      label: "Activate account",
      defaultIcon: <IoIosCheckmarkCircleOutline size={22} />,
      hoverIcon: <IoMdCheckmarkCircle size={22} color="green" />,
      hoverColor: "hover:text-green-600",
      onClick: handleActivateUser,
    },
  ];

  const GetProduct = async (status?: string) => {
    try {
      const resp = await GetProductBySeller({
        sellerId: sellerId,
        status,
      });

      if (resp?.success) {
        setProduct(resp?.payload || []);
      } else {
        toast.error(resp?.message || "Failed to fetch products");
      }
    } catch (error) {
      toast.error("An error occurred while loading products.");
    }
  };

  useEffect(() => {
    FetchSellerDetail();
    GetProduct();
  }, [sellerId]);
  return (
    <>
      <>
        <ReportHeading heading="Seller is selling repaired products but listed as new and fresh listing" />
        <MainTitle title="Ref ID: #12345" onBack={onBack} />
        <div className="flex flex-col md:flex-row gap-2 items-stretch mb-4">
          <div className="flex flex-1">
            <SellerHistory
              img={ProfileIcon}
              title={sellerDetail?.username}
              email={sellerDetail?.email}
              desc={sellerDetail?.about_me ? sellerDetail?.about_me : "N/A"}
              reviews={sellerDetail?.avg_rating}
              ratingCount={sellerDetail?.rating_count}
              statuses={[
                {
                  label: sellerDetail?.status,
                },
                {
                  Verifylabel:
                    sellerDetail?.is_verified == true
                      ? "Verified"
                      : "UnVerified",
                },
              ]}
              types={[
                {
                  label: sellerDetail?.subscription?.plan?.name || "Free",
                  color: "#252525",
                  bgColor: "#FFF5C9",
                  icon: <FaCrown color="#FFD000" size={16} />,
                },
              ]}
            />
          </div>
          <div className="md:shrink-0 items-stretch w-full md:w-[256px] flex flex-col">
            <Actions actionList={actionList} />
            <JoiningDetail
              date={sellerDetail?.created_at?.slice(0, 10)}
              verified={sellerDetail?.is_verified}
            />
          </div>
        </div>
        <SellerlistingsTable
          data={product}
          onTabChange={(status) => GetProduct(status)}
        />
      </>
    </>
  );
};

export default SellerReport;
