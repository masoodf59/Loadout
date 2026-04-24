import { arrowBlack, WhiteArrow } from "@components/Global/Icon";
import BgBannerImg from "@assets/Images/bg-banner.webp";
import { ReactSVG } from "react-svg";
import { useBreakpoint } from "@src/hooks/UseBreakPoint";
import { useNavigate } from "react-router-dom";
import useUserStore from "@src/components/Store/UseAuthStore";
import { useState, useEffect } from "react";
import SellModal from "@src/components/Modals/HeaderModal/SellModal";
import { motion } from "framer-motion";

const BannerSkeleton = () => (
  <motion.div
    initial={{ opacity: 0.4 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
    className="w-full h-[300px] md:h-[380px] lg:h-[450px] bg-gray-300 rounded-10"
  ></motion.div>
);

const Banner: React.FC = () => {
  const navigate = useNavigate();
  const [sellModal, setSellModal] = useState(false);
  const { isLoggedIn, user } = useUserStore();
  const { isMobile } = useBreakpoint();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = () => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    } else {
      return navigate("/addPost");
    }
  };

  if (loading) {
    return (
      <div className="lg:px-5 lg:pt-5">
        <BannerSkeleton />
      </div>
    );
  }

  return (
    <div className="lg:px-5 lg:pt-5 relative z-0">
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
      <div
        className="lg:py-14 md:py-12 pt-10 bg-cover bg-no-repeat bg-center lg:rounded-10"
        style={{
          backgroundImage: `url(${isMobile ? BgBannerImg : BgBannerImg})`,
        }}
      >
        <div className="container flex lg:flex-nowrap md:flex-nowrap flex-wrap p-2.5 ">
          <div className="lg:w-[50%] w-full">
            <p
              className="text-white lg:leading-16 md:leading-12 mb-2.5 
               lg:text-[52px] md:text-[42px] heading sm:text-[37px]"
            >
              The Peer-to-Peer Marketplace for the 2A Community
            </p>
            <p className="text-white mb-6 lg:pr-24">
              Verified profiles, advanced search tools, and seller analytics —
              built for trust, simplicity, and speed.
            </p>

            <div className="flex lg:flex-row flex-wrap gap-2 mb-4">
              <button
                disabled={user?.is_baned == true}
                className="group lg:px-9 px-4 cursor-pointer border border-[#556B2F] font-bold text-black rounded-[6px] bg-[var(--color-bg-yellow)] lg:py-4.5 py-2 flex items-center justify-center"
                onClick={handleNavigate}
              >
                <span className="flex items-center gap-2 ">
                  <ReactSVG src={arrowBlack} />
                  <span>Post Your Listing</span>
                </span>
              </button>

              <button
                className="group lg:px-9 px-4 cursor-pointer border border-[#556B2F] font-bold text-white rounded-6 bg-[var(--color-bg-brown)] lg:py-4.5 py-2 flex items-center justify-center"
                onClick={() => navigate("productcategory")}
              >
                <span className="flex items-center gap-2">
                  <ReactSVG src={WhiteArrow} />
                  <span>Find Gear</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
