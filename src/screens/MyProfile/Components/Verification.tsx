import { UserPlanInfo } from "@src/api/Services/AuthServices";
import CommonButton from "@src/components/Buttons/CommonButton";
import { Crown, DummyUser } from "@src/components/Global/Icon";
import VerificationModal from "@src/components/Modals/VerificationModal/VerificationModal";
import { getImage } from "@src/utils/GetImageUrl";
import React, { useEffect, useState } from "react";

export default function Verification() {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [planInfo, setPlanInfo] = useState<any>(null);

  const FetchUserPlanInfo = async () => {
    try {
      const resp = await UserPlanInfo();
      if (resp?.success == true) {
        setPlanInfo(resp?.payload);
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    FetchUserPlanInfo();
  }, []);
  return (
    <>
      {planInfo?.green_subscriptions[0]?.plan?.name !== "Pro Seller" ? (
        <>
          <p className="font-medium text-2xl text-center mt-10">
            Verification is available for Pro users
          </p>
        </>
      ) : (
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
          planInfo?.is_verified == false ? (
            <CommonButton
              label="Start Verification"
              onClick={() => {
                setShowVerificationModal(true);
              }}
              buttonContainerStyle="w-fit text-black items-center font-semibold border border-[#574E35] text-[14px]"
            />
          ) : (
            ""
          )}
        </div>
      )}

      <VerificationModal
        isVisible={showVerificationModal}
        onClose={() => setShowVerificationModal(false)}
      />
    </>
  );
}
