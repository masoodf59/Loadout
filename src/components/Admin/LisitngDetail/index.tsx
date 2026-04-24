import { FaThumbsUp } from "react-icons/fa6";
import { IoIosCloseCircle } from "react-icons/io";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { FaCrown } from "react-icons/fa";
import { IoFilter } from "react-icons/io5";
import MainTitle from "../MainHeading";
import ListStatus from "./ListStatus";
import OtherInfo from "./OtherInfo";
import Photos from "./Photos";
import CommonButton from "@components/Buttons/CommonButton";
import ReviewCard from "../ReportDetail/ReviewDetail/ReviewCard";
import SellerHistory from "../SellerDetail/SellerHistory";
import SellingTerms from "./SellingTerms";
import Category from "./Category";
import Promotions from "./Promotions";
import ProfileIcon from "../../../assets/Admin/Icons/profile.svg";
import StarsIcon from "../../../assets/Admin/Icons/rating-stars.svg";
import FeaturedIcon from "../../../assets/Admin/Icons/featured.svg";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { GetListingById } from "@src/api/Services/Admin/ListingServices";
import { UpdateMineProduct } from "@src/api/Services/ProductServices";
import { format, formatDate, parseISO } from "date-fns";

const ListingDetail = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [list, setList] = useState<any>(null);
  const { id } = useParams();

  const GetListing = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetListingById({
        listingId: id || "",
      });

      if (resp?.success) {
        setList(resp?.payload || []);
      } else {
        setIsError(true);
        toast.error(resp?.message || "Failed to fetch product");
      }
    } catch (error) {
      setIsError(true);
      toast.error("An error occurred while loading product data.");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    GetListing();
  }, []);

  const infoData = [
    {
      label: "Category",
      value: list?.category?.name,
    },
    {
      label: "Rejected At",
      value: list?.rejected_at
        ? format(parseISO(list?.rejected_at), "yy-MM-dd")
        : "-",
    },
  ];

  const filterInfoData =
    list?.status === "active" || list?.status === "sold"
      ? infoData?.filter((val: any) => val?.label === "Category")
      : infoData;

  const photosData = list?.images?.map((img: any) => img?.image_url);

  const UpdateProductStatus = async (val: string) => {
    try {
      const payload = {
        status: val,
      };
      const resp = await UpdateMineProduct(id || "", payload);
      if (resp?.success == true) {
        toast.success("Product status updated successfully");
        GetListing();
      }
    } catch (error) {
      throw error;
    }
  };

  const handleActiveProduct = () => {
    UpdateProductStatus("active");
  };
  const handleInActiveProduct = () => {
    UpdateProductStatus("rejected");
  };
  const statusList = [
    {
      label: "Active",
      icon: <IoIosCheckmarkCircle color="#079455" size={16} />,
    },
    {
      label: "Featured",
      img: FeaturedIcon,
    },
  ];
  const btns = [
    {
      label: "Approve Listing",
      icon: <FaThumbsUp />,
      styling: "bg-[#FCF055] rounded-md whitespace-nowrap !px-3 h-[45px] !py-0",
      onClick: handleActiveProduct,
      disable: list?.status.toLowerCase() == "active",
    },
    {
      label: "Reject Listing",
      icon: <IoIosCloseCircle color="#B42318" />,
      styling:
        "bg-none border h-[45px] border-[#B42318] rounded-md !px-3 text-[#B42318]",
      onClick: handleInActiveProduct,
      disable:
        list?.status.toLowerCase() == "in-active" ||
        list?.status.toLowerCase() == "rejected",
    },
  ];
  return (
    <div>
      <MainTitle
        loading={isLoading}
        error={isError}
        title={`LST-${list?.id}: ${list?.title}`}
        btns={list?.status?.toLowerCase() == "sold" ? [] : btns}
      />
      <ListStatus
        statusList={statusList}
        featured={list?.is_featured}
        status={
          list?.status?.toLowerCase() === "in-active" ? "Pending" : list?.status
        }
        price={list?.price || 0}
        desc={list?.description || "N/A"}
        loading={isLoading}
        error={isError}
      />
      <OtherInfo infoData={filterInfoData} />
      <Photos
        photosData={photosData || []}
        loading={isLoading}
        error={isError}
      />
      <div className="mb-5 flex flex-col md:flex-row items-stretch gap-2">
        <div className="w-full">
          <Category category={list?.category?.name} />
        </div>
        <div className="md:shrink-0 w-full md:w-[336px]">
          <Promotions data={list?.creator} />
        </div>
      </div>
      <SellingTerms shipping={list?.shipping_terms} />
      <div className="mb-5 flex flex-col md:flex-row gap-2 items-stretch md:gap-1">
        <div className="w-full h-full">
          <SellerHistory
            heading="Seller Details"
            img={ProfileIcon}
            title={list?.creator?.username}
            email={list?.creator?.email}
            reviews={list?.creator?.avg_rating}
            ratingCount={list?.creator?.rating_count}
            statuses={[
              {
                label:
                  list?.creator?.status === "active" ? "active" : "Inactive",
              },
              {
                Verifylabel:
                  list?.creator?.is_verified === true
                    ? "Verified"
                    : "UnVerified",
              },
            ]}
            types={[
              {
                label: !list?.creator?.subscription
                  ? "Free"
                  : list?.creator?.subscription?.plan?.name,
                color: "#252525",
                bgColor: "#FFF5C9",
                icon: !list?.creator?.subscription ? (
                  ""
                ) : (
                  <FaCrown color="#FFD000" size={16} />
                ),
              },
            ]}
          />
        </div>
      </div>
      <div className="bg-wrapper">
        <div className="flex justify-between flex-wrap sm:flex-nowrap items-center gap-2 mb-3">
          <h3 className="!text-lg md:!text-xl font-bold">
            Reviews and Feedback
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium whitespace-nowrap">
              Filter By
            </span>
            <CommonButton
              label="Ratings"
              left_icon={<IoFilter />}
              buttonContainerStyle="border border-[#252525] text-sm !px-2.5 !py-2 w-full max-w-[98px]"
            />
          </div>
        </div>
        {list?.ratings?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {list?.ratings?.map((val: any) => {
              return (
                <>
                  <ReviewCard
                    icon={ProfileIcon}
                    name={val?.name}
                    time="5 hours  ago"
                    ratingStars={StarsIcon}
                    rating="(5.0)"
                    desc="Great seller. Clear photos, fast replies. Shipped next day with tracking; optic exactly as described. "
                  />
                </>
              );
            })}
          </div>
        ) : (
          <div className="text-md font-medium text-center">
            {"No Reviews Found"}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListingDetail;
