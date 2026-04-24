import { FaCircleCheck } from "react-icons/fa6";
import { FaCrown } from "react-icons/fa";
import MainTitle from "../MainHeading";
import StripeIcon from "../../../assets/Admin/Icons/stripe.svg";
import { useEffect, useState } from "react";
import { getImage } from "@src/utils/GetImageUrl";
import { DummyUser } from "@src/components/Global/Icon";
import { getPaidListingDetail } from "@src/api/Services/PlanServices";
import { useParams } from "react-router-dom";
import { IoCloseCircle } from "react-icons/io5";
import { format } from "date-fns";

const TransactionDetail = () => {
  const { id } = useParams();
  const [paidListing, setPaidListing] = useState<any>(null);
  const FetchPaidListingDetail = async () => {
    try {
      const resp = await getPaidListingDetail(id);
      if (resp?.success === true) {
        setPaidListing(resp?.payload);
      }
    } catch (error) {
      throw error;
    }
  };
  useEffect(() => {
    FetchPaidListingDetail();
  }, []);
  return (
    <div>
      <div className="mb-4">
        <MainTitle title={paidListing?.id} />
      </div>
      <div className="bg-wrapper mb-4">
        <div className="flex items-start flex-wrap gap-3 md:flex-nowrap md:gap-7 mb-5">
          <div className="flex gap-2 items-center">
            <img
              src={getImage(paidListing?.image, DummyUser)}
              alt="profile icon"
              className="rounded-full w-10 h-10 md:w-14 md:h-14"
            />
            <div className="text-[#444444] text-sm font-normal">
              <h5 className="!text-base font-bold text-black">
                {paidListing?.username}
              </h5>
              <p>{paidListing?.email}</p>
            </div>
          </div>
          <div>
            <h5 className="text-base font-normal text-black mb-1">Status:</h5>
            {paidListing?.status?.toLowerCase() == "active" ? (
              <div className="bg-[#F3F8FB] inline-flex items-center gap-1 rounded-[1000px] p-2">
                <FaCircleCheck color="#079455" size={16} />
                <span className="text-xs font-medium">
                  {paidListing?.status}
                </span>
              </div>
            ) : (
              <div className="bg-[#FFF4F4] inline-flex items-center gap-1 rounded-[1000px] p-2">
                <IoCloseCircle size={16} color="#c92828" />
                <span className="text-xs font-medium text-[#FF4D4D]">
                  {paidListing?.status}
                </span>
              </div>
            )}
          </div>
          <div>
            <h5 className="text-base font-normal text-black mb-1">
              Tier type:
            </h5>
            {paidListing?.subscriptions[0]?.plan?.name ? (
              <div className="bg-[#FFF5C9] inline-flex items-center gap-1 rounded-[1000px] p-2">
                <FaCrown color="#FFD000" size={16} />
                <span className="text-xs font-medium">
                  {paidListing?.subscriptions[0]?.plan?.name}
                </span>
              </div>
            ) : (
              "-"
            )}
          </div>
          <div className="text-sm text-[#444444] font-normal">
            <h5 className="text-base font-normal text-black mb-1">
              Purchase date:
            </h5>
            {paidListing?.created_at && (
              <p>{format(new Date(paidListing?.created_at), "dd-MM-yyyy")} </p>
            )}
          </div>
          <div className="text-sm text-[#444444] font-normal">
            <h5 className="text-base font-normal text-black mb-1">Price:</h5>
            {paidListing?.subscriptions[0]?.plan?.price ? (
              <p>{paidListing?.subscriptions[0]?.plan?.price}</p>
            ) : (
              "-"
            )}
          </div>
        </div>
      </div>
      <div className="bg-wrapper mb-4">
        <div className="flex flex-wrap md:flex-nowrap gap-2 mb-5">
          <>
            <div className="bg-[#F3F8FB] rounded-lg p-4 flex justify-between items-center gap-1 flex-wrap md:flex-nowrap w-full">
              <div className="text-sm text-[#444444] font-normal flex flex-col">
                <strong className="text-base font-medium text-black">
                  Bumps purchased:
                </strong>
                <span>{paidListing?.addons?.bump?.count}</span>
              </div>
              <div className="text-sm text-[#444444] font-normal flex flex-col">
                <strong className="text-base font-medium text-black">
                  Bump price
                </strong>
                <span>{paidListing?.addons?.bump?.total_amount}</span>
              </div>
            </div>

            <div className="bg-[#F3F8FB] rounded-lg p-4 flex justify-between items-center gap-1 flex-wrap md:flex-nowrap w-full">
              <div className="text-sm text-[#444444] font-normal flex flex-col">
                <strong className="text-base font-medium text-black">
                  Listing purchased:
                </strong>
                <span>{paidListing?.addons?.listing?.count}</span>
              </div>
              <div className="text-sm text-[#444444] font-normal flex flex-col">
                <strong className="text-base font-medium text-black">
                  listing price
                </strong>
                <span>{paidListing?.addons?.listing?.total_amount}</span>
              </div>
            </div>
            <div className="bg-[#F3F8FB] rounded-lg p-4 flex justify-between items-center gap-1 flex-wrap md:flex-nowrap w-full">
              <div className="text-sm text-[#444444] font-normal flex flex-col">
                <strong className="text-base font-medium text-black">
                  Total purchase amount:
                </strong>
                <span>{paidListing?.addons?.totalAmmount}</span>
              </div>
            </div>
          </>
        </div>
        <div className="bg-[#F3F8FB] rounded-lg p-4 flex justify-between items-center gap-1 flex-wrap sm:flex-nowrap w-full">
          <div className="flex flex-col gap-2">
            <strong className="text-base font-medium text-black">
              Payment method:
            </strong>
            <img src={StripeIcon} alt="stripe" className="h-5 w-12" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetail;
