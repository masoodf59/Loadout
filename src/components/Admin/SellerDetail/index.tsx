import { FaCrown } from "react-icons/fa";
import SellerHistory from "./SellerHistory";
import JoiningDetail from "./JoiningDetail";
import Actions from "./Actions";
import SellerlistingsTable from "./SellerlistingsTable";
import ProfileIcon from "../../../assets/Images/userDummy.png";
import MainTitle from "../MainHeading";
import { useParams } from "react-router-dom";
import {
  GetByIdSeller,
  GetProductBySeller,
} from "@src/api/Services/Admin/SellerServices";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getImage } from "@src/utils/GetImageUrl";
import Pagination from "../Pagination";
import { RiErrorWarningFill, RiErrorWarningLine } from "react-icons/ri";
import { AiFillStop, AiOutlineStop } from "react-icons/ai";
import { UserWarn } from "@src/api/Services/Admin/UserServices";
import { updateUserStatusData } from "@src/api/Services/Admin/ProfileSevices";
import {
  IoIosCheckmarkCircleOutline,
  IoMdCheckmarkCircle,
} from "react-icons/io";

interface Action {
  label: string;
  defaultIcon: React.ReactNode;
  hoverIcon?: React.ReactNode;
  hoverColor?: string;
  onClick?: () => void;
}

const SellerDetail = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [productLoading, setProductLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [seller, setSeller] = useState<any>(null);
  const [product, setProduct] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(10);
  const { id } = useParams();

  const GetSeller = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetByIdSeller({
        sellerId: id || "",
      });

      if (resp?.success) {
        setSeller(resp?.payload || []);
      } else {
        setIsError(true);
        toast.error(resp?.message || "Failed to fetch seller");
      }
    } catch (error) {
      setIsError(true);
      toast.error("An error occurred while loading seller data.");
    } finally {
      setIsLoading(false);
    }
  };

  const GetProduct = async (status?: string) => {
    setProductLoading(true);
    setIsError(false);

    try {
      const resp = await GetProductBySeller({
        sellerId: id!,
        status,
        page: currentPage,
        limit: entriesPerPage,
      });

      if (resp?.success) {
        setProduct(resp?.payload || []);
        setTotalEntries(resp?.payload?.totalRecords || 0);
      } else {
        setIsError(true);
        toast.error(resp?.message || "Failed to fetch products");
      }
    } catch (error) {
      setIsError(true);
      toast.error("An error occurred while loading products.");
    } finally {
      setProductLoading(false);
    }
  };

  const handleBanUser = async () => {
    try {
      const payload = {
        is_baned: true,
      };
      const resp = await updateUserStatusData(id || "", payload);
      if (resp.success == true) {
        toast.success("Account ban successfully");
        GetSeller();
      }
    } catch (error) {
      throw error;
    }
  };
  const handleWarnUser = async () => {
    try {
      const resp = await UserWarn(id);
      if (resp.success == true) {
        toast.success("User warn successfully");
        GetSeller();
      }
    } catch (error) {
      throw error;
    }
  };
  const handleActivateUser = async () => {
    try {
      const payload = {
        is_baned: false,
      };
      const resp = await updateUserStatusData(id || "", payload);
      if (resp.success == true) {
        toast.success("Account activate successfully");
        GetSeller();
      }
    } catch (error) {
      throw error;
    }
  };

  const actionList: Action[] = [
    {
      label: "Ban user",
      defaultIcon: <AiOutlineStop size={22} />,
      hoverIcon:
        seller?.is_baned == true ? (
          <AiOutlineStop size={22} />
        ) : (
          <AiFillStop size={22} color="red" />
        ),
      hoverColor: seller?.is_baned == true ? "" : "hover:text-red-600",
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
      hoverIcon:
        seller?.is_baned == false ? (
          <IoIosCheckmarkCircleOutline size={22} />
        ) : (
          <IoMdCheckmarkCircle size={22} color="green" />
        ),
      hoverColor: seller?.is_baned == false ? "" : "hover:text-green-600",
      onClick: handleActivateUser,
    },
  ];

  useEffect(() => {
    GetProduct();
  }, []);
  useEffect(() => {
    GetSeller();
  }, [currentPage]);

  return (
    <>
      <div className="mb-4">
        <MainTitle
          title={`Slr-${seller?.id}`}
          loading={isLoading}
          error={isError}
        />
      </div>

      <div className="flex flex-col md:flex-row gap-2 items-stretch mb-4">
        <div className="flex-1 flex">
          <SellerHistory
            img={getImage(seller?.image, ProfileIcon)}
            title={seller?.username ?? "N/A"}
            email={seller?.email ?? "N/A"}
            desc={seller?.about_me ?? "N/A"}
            reviews={seller?.rating_count ?? 0}
            ratingCount={seller?.rating_count}
            loading={isLoading}
            error={isError}
            statuses={[
              {
                label: seller?.status,
              },
            ]}
            types={[
              {
                label: "Standard tier",
                color: "#252525",
                bgColor: "#FFF5C9",
                icon: <FaCrown color="#FFD000" size={16} />,
              },
            ]}
          />
        </div>

        <div className="md:shrink-0 items-stretch w-full md:w-[256px] flex flex-col">
          <Actions
            actionList={seller?.status === "pending" ? [] : actionList}
            data={seller}
          />
          <JoiningDetail
            date={seller?.created_at?.slice(0, 10)}
            verified={seller?.is_verified}
            loading={isLoading}
            error={isError}
          />
        </div>
      </div>

      <SellerlistingsTable
        data={product}
        onTabChange={(status) => GetProduct(status)}
        loading={productLoading}
        error={isError}
      />
      {totalEntries > 0 && (
        <Pagination
          totalEntries={totalEntries}
          entriesPerPage={entriesPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </>
  );
};

export default SellerDetail;
