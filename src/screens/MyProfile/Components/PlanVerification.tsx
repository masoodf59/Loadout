import CommonButton from "@components/Buttons/CommonButton";
import { crossicon, Crown, DummyUser, NotFound } from "@components/Global/Icon";
import VerificationModal from "@components/Modals/VerificationModal/VerificationModal";
import { UserPlanInfo } from "@src/api/Services/AuthServices";
import {
  AutoRenewalSubscription,
  CancelSubscription,
} from "@src/api/Services/PlanServices";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { getImage } from "@src/utils/GetImageUrl";
import { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const PlanVerification = () => {
  const navigate = useNavigate();
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const [planInfo, setPlanInfo] = useState<any>(null);

  const FetchUserPlanInfo = async () => {
    try {
      const resp = await UserPlanInfo();
      if (resp?.success == true) {
        setPlanInfo(resp?.payload);
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage || "Something went wrong");
    }
  };

  const handleCancelSubscription = async () => {
    try {
      const resp = await CancelSubscription();

      toast.success("Subscription cancel successfully");
      FetchUserPlanInfo();
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage);
    }
  };

  const handleChange = async (e: any) => {
    try {
      const payload = {
        auto_renewal: e.target.checked,
      };
      const resp = await AutoRenewalSubscription(payload);

      toast.success("Auto renewal status updated");
      FetchUserPlanInfo();
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    FetchUserPlanInfo();
  }, []);
  return (
    <>
      {planInfo?.green_subscriptions[0]?.status === "active" && (
        <div className="flex flex-wrap items-center justify-end items-end gap-3 mb-4">
          {planInfo?.green_subscriptions[0]?.plan?.name ===
          "Standard Seller" ? (
            <>
              <CommonButton
                label="Upgrade Plan"
                type="submit"
                buttonContainerStyle="!w-fit text-black  text-md font-semibold justify-center bg-[var(--color-bg-yellow)]"
                onClick={() => navigate("/subscriptionplandetail")}
              />
              <CommonButton
                label="Cancel Subscription"
                type="submit"
                buttonContainerStyle="!w-fit text-black  text-md  font-semibold text-white justify-center bg-red-600"
                onClick={handleCancelSubscription}
              />
            </>
          ) : planInfo?.green_subscriptions[0]?.plan?.name === "Pro Seller" ? (
            <>
              <CommonButton
                label="Cancel Subscription"
                type="submit"
                buttonContainerStyle="!w-fit text-black  text-md  font-semibold text-white justify-center bg-red-600"
                onClick={handleCancelSubscription}
              />
            </>
          ) : (
            <CommonButton
              label="Upgrade Plan"
              type="submit"
              buttonContainerStyle="!w-fit text-black  text-md font-semibold justify-center bg-[var(--color-bg-yellow)]"
              onClick={() => navigate("/subscriptionplandetail")}
            />
          )}
        </div>
      )}
      <div className="bg-[var(--color-bg-light-gray)] rounded-20 py-10 px-7 pt-6 pb-14">
        <div>
          <div className="flex md:flex-row flex-col justify-between gap-4 lg:mb-2.5 mb-10">
            <div className="flex gap-4">
              <img
                src={getImage(planInfo?.image, DummyUser)}
                alt=""
                className="rounded-full w-12 h-12 object-cover"
              />
              <div className="flex flex-col">
                <p className="!font-bold">{planInfo?.username}</p>
                <div className="flex md:flex-row flex-col lg:items-center gap-2.5">
                  {planInfo?.is_pro && (
                    <p className="flex gap-2.5 bg-[#252525] rounded-10 py-1 px-2 text-white text-[14px] justify-center w-fit">
                      <img src={Crown} alt="" />
                      Pro Seller
                    </p>
                  )}
                  <p className="text-[14px]">
                    {planInfo?.is_verified == false
                      ? "Not verified yet! Verify Now!"
                      : "Verified"}
                  </p>
                </div>
              </div>
            </div>
            {planInfo?.green_subscriptions?.length > 0 &&
              planInfo?.green_subscriptions[0]?.status === "active" && (
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm ">Plan auto renewal</p>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={planInfo?.green_subscriptions[0]?.auto_renewal}
                      onChange={handleChange}
                    />
                    <div
                      className="w-11 h-6 bg-gray-300 rounded-full peer
           peer-checked:bg-blue-600
           after:content-['']
           after:absolute after:top-0.5 after:left-0.5
           after:w-5 after:h-5 after:bg-white after:rounded-full
           after:transition-all
           peer-checked:after:translate-x-5"
                    ></div>
                  </label>
                </div>
              )}
          </div>
        </div>
        {planInfo?.green_subscriptions?.length > 0 ? (
          <div>
            {planInfo?.green_subscriptions?.map((plan: any, index: number) => (
              <div
                key={index}
                className="rounded-10 p-4 border border-[var(--color-border-black-10)] grid lg:grid-cols-6 w-full lg:justify-between lg:gap-20 gap-5"
              >
                <div className="bg-bg-brown lg:col-span-2 px-5 py-6 rounded-12 text-white">
                  <p className="text-[16px] font-roboto font-bold mb-2">
                    {plan?.plan?.name}
                  </p>
                  <div className="text-[50px] font-khula font-bold">
                    ${plan?.plan?.price}
                    <span className="text-2xl font-bold">/ Year</span>
                  </div>
                  <p className="font-roboto text-[16px] my-4 font-normal">
                    {plan?.plan?.description}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <ul className="my-6 space-y-3 text-[16px] font-roboto font-normal grid lg:grid-cols-2">
                    {plan?.plan?.features?.map((feature: any, idx: number) => (
                      <li key={idx} className="flex items-center gap-2">
                        {feature?.is_allowed === true ? (
                          <FaCheck size={15} className="text-green-900 " />
                        ) : (
                          <img src={crossicon} alt="" />
                        )}
                        <span className="text-black">{feature?.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3">
            <img src={NotFound} alt="" />
            <p className="text-lg font-medium text-gray-600">
              No plan purchase
            </p>
          </div>
        )}
        <VerificationModal
          isVisible={showVerificationModal}
          onClose={() => setShowVerificationModal(false)}
        />
      </div>
    </>
  );
};

export default PlanVerification;
