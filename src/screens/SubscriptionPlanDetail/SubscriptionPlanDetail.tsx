import CommonButton from "@components/Buttons/CommonButton";
import {
  arrowright,
  checkicon,
  crossicon,
  GunShot,
} from "@components/Global/Icon";
import {
  fetchPaymentPlans,
  PurchasePlan,
} from "@src/api/Services/PlanServices";
import SellModal from "@src/components/Modals/HeaderModal/SellModal";
import useUserStore from "@src/components/Store/UseAuthStore";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { motion } from "framer-motion";
import sparkle from "../../assets/Icons/sparkles.svg";

const SkeletonBox = ({ className }: { className?: string }) => (
  <motion.div
    className={`bg-gray-200 rounded-md ${className}`}
    initial={{ opacity: 0.4 }}
    animate={{ opacity: 1 }}
    transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
  />
);

const SubscriptionPlanDetail: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useUserStore();
  const [sellModal, setSellModal] = useState(false);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  const FetchAllPlansList = async () => {
    try {
      const resp = await fetchPaymentPlans("DETAILS");
      if (resp?.success === true) {
        setPlans(resp?.payload?.records);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handlePurchasePlan = async (data: any) => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    }
    if (data?.name === "Buyer/Casual Seller") return;
    navigate("/checkout-info-form", { state: data });
  };

  useEffect(() => {
    FetchAllPlansList();
  }, []);

  return (
    <div>
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />

      <div className="lg:py-12 px-5 w-[98%] md:w-[93%] lg:w-[90%] mx-auto">
        <nav className="py-5">
          <Link to="/" className="hover:text-black text-gray-700">
            Home
          </Link>{" "}
          &gt;{" "}
          <span>
            <strong>Subscription Plan</strong>
          </span>
        </nav>

        <div className="lg:mb-12 mb-5">
          <p className="text-gray-900 text-4xl font-bold">
            Loadout Seller Subscriptions – Feature Guide
          </p>
          <p className="text-gray-500">
            Loadout offers three subscription tiers designed for different
            levels of selling activity. Below you’ll find a detailed explanation
            of each feature and how it works in practice, so you know exactly
            what you’re getting with each plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {loading ? (
            <>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg p-6 shadow-lg h-[700px]  bg-gray-100"
                >
                  <SkeletonBox className="h-5 w-40 mb-3" />
                  <SkeletonBox className="h-10 w-32 mb-5" />
                  <SkeletonBox className="h-4 w-full mb-5" />

                  <SkeletonBox className="h-10 w-full mb-6" />

                  <div className="space-y-3">
                    <SkeletonBox className="h-4 w-full" />
                    <SkeletonBox className="h-4 w-5/6" />
                    <SkeletonBox className="h-4 w-4/6" />
                    <SkeletonBox className="h-4 w-3/6" />
                  </div>

                  <SkeletonBox className="h-4 w-40 mt-6" />
                </motion.div>
              ))}
            </>
          ) : (
            plans?.map((plan: any, index: number) => (
              <div
                key={index}
                className={`rounded-2xl p-6 relative shadow-lg border border-[var(--color-border-black-10)] ${
                  plan?.name == "Standard Seller"
                    ? "bg-gray-900 text-white border-gray-700"
                    : "bg-white"
                }`}
              >
                {plan?.name === "Standard Seller" && (
                  <p className="py-3 w-fit flex gap-1 absolute -top-5 right-9 px-3 rounded-full bg-[var(--color-bg-yellow)] text-black font-semibold">
                    <img src={sparkle} alt="" /> Most Popular
                  </p>
                )}
                <p className="text-[16px] font-roboto font-bold mb-2">
                  {plan?.name}
                </p>

                <div className="text-[50px] font-khula font-bold">
                  ${plan?.price}
                  <span className="text-2xl font-semibold text-gray-600">
                    / Year
                  </span>
                </div>

                <p className="font-roboto text-[18px] my-4 font-bold text-center">
                  {plan?.heading}
                </p>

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
                  {plan?.features?.map((feature: any, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <img
                        src={feature?.is_allowed ? checkicon : crossicon}
                        alt=""
                      />
                      <div className="flex flex-col">
                        <span className="text-md font-bold">
                          {feature?.type}
                        </span>
                        <span>{feature?.details}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="font-roboto text-[16px] font-normal">
                  {plan.note}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="text-center flex flex-col justify-center items-center">
          <CommonButton
            label="Refund & Cancellation Policy"
            onClick={() => navigate("/returnpolicy")}
            buttonContainerStyle="text-black font-semibold border mb-8"
          />
        </div>
      </div>

      {/* Bottom Section */}
      {loading === false && (
        <div className="lg:py-20 py-10 px-5 bg-[var(--color-bg-light-gray)]">
          <div className="grid lg:grid-cols-2 grid-cols-1 container items-center lg:gap-20 gap-10">
            <div className="order-2 lg:order-1">
              <h3 className="capitalize">What’s included for everyone</h3>
              <p className="pr-10">
                Loadout is a peer-to-peer marketplace built for the tactical
                community — where members can buy and sell tactical equipment,
                firearm parts, optics, accessories, and more, all in one trusted
                space.
              </p>
              <p className="font-bold">Core Features:</p>
              <ul className="list-disc list-outside pl-5">
                <li>
                  <strong>Unified Profile:</strong> One account for both buying
                  and selling — no switching required.
                </li>
                <li>
                  <strong>In-App Messaging:</strong> Communicate directly and
                  securely with other members.
                </li>

                <li>
                  <strong>Safety Tools:</strong> Built-in features to help
                  prevent scams and protect community trust.
                </li>
                <li>
                  <strong>Public Profiles:</strong> Showcase your activity,
                  build credibility, and receive ratings and feedback.
                </li>

                <li>
                  <strong>Item Listings:</strong> Post and manage your gear
                  easily from your dashboard.
                </li>
              </ul>
              <p className="mt-2">
                <a
                  href="https://loadoutp2p.com/singleblogpage/5"
                  target="__blank"
                  className="font-bold underline"
                >
                  {" "}
                  See our Subscription Tier Guide
                </a>{" "}
                for help deciding which tier is right for you!
              </p>
            </div>

            <div className="lg:max-w-[620px] m-auto">
              <img src={GunShot} alt="" className="w-full rounded-10" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionPlanDetail;
