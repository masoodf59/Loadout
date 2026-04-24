import CommonButton from "@components/Buttons/CommonButton";
import {
  arrowright,
  checkicon,
  crossicon,
  NotFound,
} from "@components/Global/Icon";
import { fetchPaymentPlans } from "@src/api/Services/PlanServices";
import SellModal from "@src/components/Modals/HeaderModal/SellModal";
import useUserStore from "@src/components/Store/UseAuthStore";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const SkeletonPlanCard = () => (
  <motion.div
    initial={{ opacity: 0.4 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
    className="rounded-lg p-6 h-[700px] shadow-lg border bg-gray-200 border-gray-200"
  >
    <div className="h-6 w-1/3 bg-gray-100 rounded mb-4"></div>
    <div className="h-10 w-1/2 bg-gray-100 rounded mb-4"></div>
    <div className="h-4 w-3/4 bg-gray-100 rounded mb-6"></div>
    <div className="h-10 w-full bg-gray-100 rounded mb-6"></div>

    <ul className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="h-5 w-5 bg-gray-100 rounded"></div>
          <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
        </div>
      ))}
    </ul>

    <div className="h-4 w-3/4 bg-gray-300 rounded mt-6"></div>
  </motion.div>
);

const Subscription: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useUserStore();
  const [plans, setPlans] = useState([]);
  const [sellModal, setSellModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOnClick = () => {
    navigate("/subscriptionplandetail", { state: plans });
  };

  const FetchAllPlansList = useCallback(async () => {
    try {
      setLoading(true);
      const resp = await fetchPaymentPlans("");
      if (resp?.success === true) {
        setPlans(resp?.payload?.records);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePurchasePlan = async (data: any) => {
    try {
      if (!isLoggedIn()) return setSellModal(true);
      if (data?.name === "Buyer/Casual Seller") return;
      navigate("/checkout-info-form", { state: data });
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    FetchAllPlansList();
  }, []);

  return (
    <div>
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />

      <div className="bg-gray-50 py-12 px-2.5">
        <div className="text-center lg:mb-12 mb-5">
          <p className="lg:text-4xl md:text-3xl text-2xl font-bold">
            Choose A Subscription Plan
          </p>
          {plans?.length > 0 && !loading && (
            <p className="text-gray-500">
              Pick a plan. Upgrade any time. Annual pricing.
            </p>
          )}
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {loading
            ? [...Array(3)].map((_, i) => <SkeletonPlanCard key={i} />)
            : plans?.map((plan: any, index: number) => (
                <div
                  key={index}
                  className={`rounded-lg p-6 shadow-lg border border-[var(--color-border-black-10)] ${
                    plan?.name == "Standard Seller"
                      ? "bg-gray-900 text-white border-gray-700"
                      : "bg-white"
                  }`}
                >
                  <p className="text-[16px] font-roboto font-bold mb-2">
                    {plan?.name}
                  </p>

                  <div className="text-[50px] font-khula font-bold">
                    ${plan?.price}
                    <span className="text-2xl font-semibold text-gray-600">
                      / Year
                    </span>
                  </div>

                  <p className="font-roboto text-[16px] my-4 font-normal">
                    {plan?.description}
                  </p>

                  {plan?.purchased === true &&
                  isLoggedIn() &&
                  (plan?.status === "pending_verification" ||
                    plan?.status === "failed" ||
                    plan?.status === "active") ? (
                    <>
                      <CommonButton
                        label={plan?.status_message || "Current Plan"}
                        right_icon={arrowright}
                        buttonContainerStyle={`flex justify-center font-roboto text-[16px] ${
                          plan?.purchased === true &&
                          isLoggedIn() &&
                          (plan?.status === "pending_verification" ||
                            plan?.status === "failed" ||
                            plan?.status === "active")
                            ? "bg-gray-400 text-gray-100"
                            : "bg-[var(--color-bg-yellow)] text-black"
                        } cursor-pointer items-center gap-2 !w-full py-2 rounded-6 ${
                          plan.name == "Standard Seller"
                            ? "bg-[var(--color-bg-yellow)] text-black font-bold"
                            : "bg-[var(--color-bg-yellow)] font-bold"
                        }`}
                        onClick={() => handlePurchasePlan(plan)}
                      />
                    </>
                  ) : (
                    <CommonButton
                      label={"Select"}
                      right_icon={arrowright}
                      buttonContainerStyle={`flex justify-center font-roboto text-[16px] cursor-pointer items-center gap-2 !w-full py-2 rounded-6 ${
                        plan.name == "Standard Seller"
                          ? "bg-[var(--color-bg-yellow)] text-black font-bold"
                          : "bg-[var(--color-bg-yellow)] font-bold"
                      }`}
                      onClick={() => handlePurchasePlan(plan)}
                    />
                  )}

                  <ul className="my-6 space-y-2 text-[16px] font-roboto font-normal">
                    {Array.isArray(plan?.features) &&
                      plan?.features?.map((feature: any, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <img
                            src={feature?.is_allowed ? checkicon : crossicon}
                            alt=""
                          />
                          <div className="flex flex-col">
                            <span className="text-md font-bold">
                              {feature?.title}
                            </span>
                            <span>{feature?.description}</span>
                          </div>
                        </li>
                      ))}
                  </ul>

                  <p className="font-roboto text-[16px] font-normal">
                    {plan?.note}
                  </p>
                </div>
              ))}
        </div>

        {!loading && plans?.length == 0 && (
          <div className="flex flex-col justify-center items-center my-10">
            <img src={NotFound} alt="" />
            <p className="text-lg text-center text-gray-800 font-medium">
              Plans Not Found
            </p>
          </div>
        )}

        {plans?.length > 0 && !loading && (
          <div className="text-center flex flex-col justify-center items-center">
            <CommonButton
              label="See Plan Details and Refund Policy"
              onClick={handleOnClick}
              buttonContainerStyle="text-black font-semibold border mb-8"
            />
            <p className="text-[#252525B3]">
              Loadout does not facilitate transactions; subscriptions cover
              posting tools and promotional features only.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Subscription;
