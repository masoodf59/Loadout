import HomeModal from "@components/Modals/HomeModals/HomeModal";
import PlanSelectionModal from "@components/Modals/HomeModals/PlanSelectionModal";
import Banner from "./Components/Banner";
import FeatureListing from "./Components/FeatureListing";
import RelatedBlogs from "./Components/RelatedBlogs";
import Slider from "./Components/Slider";
import Subscription from "./Components/Subscription";
import { useEffect, useState } from "react";
import { UserPlanInfo } from "@src/api/Services/AuthServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [showModal, setShowModal] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const { setUser, user } = useUserStore();
  const navigate = useNavigate();

  const getUserData = async () => {
    try {
      const resp = await UserPlanInfo();
      if (resp?.success == true) {
        setUser(resp?.payload);
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  useEffect(() => {
    const isAdult =
      localStorage.getItem("isAdult") || sessionStorage.getItem("isAdult");
    const isPlanBuy = localStorage.getItem("PlanBuy");
    if (!isAdult) {
      setShowModal(true);
    }

    if (
      user?.green_subscriptions[0]?.plan?.name === "Buyer/Casual Seller" &&
      isPlanBuy !== "No"
    ) {
      setShowPlanModal(true);
    }
  }, [user]);

  const handlePlanModalYes = () => {
    setShowPlanModal(false);
    navigate("/subscriptionplandetail");
  };

  const handlePlanModalNo = () => {
    setShowPlanModal(false);
    localStorage.setItem("PlanBuy", "No");
  };

  return (
    <div className="overflow-x-hidden">
      <Banner />
      <Slider />
      <FeatureListing />
      <Subscription />
      <RelatedBlogs />
      <HomeModal isVisible={showModal} onClose={() => setShowModal(false)} />
      <PlanSelectionModal
        isVisible={showPlanModal}
        onClose={() => setShowPlanModal(false)}
        onYes={handlePlanModalYes}
        onNo={handlePlanModalNo}
      />
    </div>
  );
};

export default Home;
