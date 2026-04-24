import { Link, useNavigate, useParams } from "react-router-dom";
import SellerProfile from "@screens/SellarDetailPage/Components/SellerProfile";
import VerifiedRating from "./Components/VerifiedRating/VerifiedRating";
import { Editicon, NotFound, UDownicon } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import { PrimaryButton } from "@components/Buttons/PrimaryButton";
import { AnimatePresence, motion } from "framer-motion";
import ReusableDropdown from "@components/DropDown/ReusableDropdown";
import { useEffect, useRef, useState } from "react";
import Comments from "./Components/Comments";
import { feedbacks } from "@data/feedbacks";
import FeedbackRatingModal from "@components/Modals/FeedbackRatingModal/FeedbackRatingModal";
import { GetProfileInfo } from "@src/api/Services/RatingServices";
import ProductCard from "@src/components/ProductCard/ProductCard";
import { GetSellerPostData } from "@src/api/Services/MyProfileServices";
import useUserStore from "@src/components/Store/UseAuthStore";

const RectangleSkeleton = ({ height = 200, width = "100%" }) => (
  <div
    className="bg-gray-200 animate-pulse rounded-md"
    style={{ height: `${height}px`, width }}
  ></div>
);

const SellerDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useUserStore();
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [priorityOpens, setPriorityOpens] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [filterValue, setFilterValue] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  console.log(userInfo, "jkcdghjkhdfkghklfhgklj");
  const GetAllFeatureProducts = async () => {
    setLoadingProducts(true);
    const resp = await GetSellerPostData(id, filterValue);
    if (resp?.success) {
      const newData = resp?.payload?.records?.map((val: any) => ({
        ...val,
        creator: {
          ...val?.creator,
          is_verified: userInfo?.is_verified,
          green_subscriptions: userInfo?.green_subscriptions,
        },
      }));
      setProducts(newData);
    }
    setLoadingProducts(false);
  };

  useEffect(() => {
    GetAllFeatureProducts();
  }, [filterValue]);

  const sortRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setPriorityOpens(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchUserInfo = async () => {
    try {
      setLoadingProfile(true);
      const res = await GetProfileInfo(Number(id));
      if (res.success) {
        setUserInfo(res.payload);
      }
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleItemsSold = () => {
    setFilterValue("sold");
    setPriorityOpens(false);
  };
  const handleItemsActive = () => {
    setFilterValue("active");
    setPriorityOpens(false);
  };
  const handleItemsAll = () => {
    setFilterValue("");
    setPriorityOpens(false);
  };
  console.log(userInfo, "jdkshfjkdhjkghkjdfhgjk");
  const SortDataOptions = [
    { label: "All", onClick: handleItemsAll },
    { label: "Sold", onClick: handleItemsSold },
    { label: "Active", onClick: handleItemsActive },
  ];

  const handleCloseRatingModel = () => {
    setShowRatingModal(false);
    fetchUserInfo();
  };

  useEffect(() => {
    if (id) fetchUserInfo();
  }, [id]);

  return (
    <>
      <div>
        <div className="2xl:max-w-[70%] 2xl:mx-auto w-[97%] mx-auto">
          <div className="flex md:flex-row flex-col gap-2 justify-between  pt-14 pb-9">
            <nav className="text-sm  w-fit">
              <Link to="/">Home</Link> &gt;{" "}
              <span className="text-black font-medium">
                {userInfo?.username}'s profile
              </span>
            </nav>
            <div className="md:text-end md:w-fit w-full">
              {user?.id == id && (
                <CommonButton
                  label="Profile Settings"
                  onClick={() => navigate(`/my-profile/${id}`)}
                  buttonContainerStyle="!w-fit text-black items-center font-medium  bg-[var(--color-bg-yellow)] lg:!p-3 lg:!px-6 p-2"
                />
              )}
            </div>
          </div>

          <div className="container lg:p-6 p-6 bg-[var(--color-bg-light-brown)] rounded-20">
            {loadingProfile ? (
              <RectangleSkeleton height={250} />
            ) : (
              <SellerProfile userInfo={userInfo} />
            )}
          </div>

          <div className="flex lg:flex-row md:flex-row flex-col justify-between md:items-center bg-[var(--color-bg-light-gray)] rounded-16 py-6 px-6 mt-16 mb-6">
            <div>
              <p className="lg:text-4xl md:text-3xl text-2xl font-bold mb-1 text-gray-800">
                Verified Rating
              </p>
              <p className="text-[#252525CC] lg:mb-0 mb-2.5">
                Verified Ratings are published only after both parties verify
                the sale.
              </p>
            </div>
            {user?.id !== Number(id) && (
              <CommonButton
                label="Give Seller Rating"
                left_icon={Editicon}
                onClick={() => setShowRatingModal(true)}
                buttonContainerStyle="w-fit text-[#252525] items-center font-bold justify-center border border-[#252525] !px-6"
              />
            )}
          </div>

          <VerifiedRating RatingModel={showRatingModal} />

          <Comments
            feedbacks={feedbacks}
            title="General Comments"
            showCommonButton={user?.id !== Number(id) ? false : true}
            sellerId={id || ""}
          />
        </div>

        <div className="w-full py-20 lg:px-[50px] px-[20px] flex flex-col bg-[#F9F7F3] my-10">
          <div className="container">
            <div className="flex lg:flex-row justify-between flex-col mb-8">
              <p className="font-khula lg:text-4xl md:text-3xl text-3xl  font-bold text-center text-[#252525] mb-3">
                Seller’s Listings
              </p>

              <div ref={sortRef} className="relative flex items-center gap-3">
                <p className="w-25">Sort By:</p>
                <PrimaryButton
                  btnText={filterValue == "" ? "All" : filterValue}
                  btnClass="text-[15px] !rounded-10 border text-[#25252566] border-[var(--color-border-black-20)] !p-2"
                  onClick={() => setPriorityOpens(!priorityOpens)}
                  showImg={true}
                  img={UDownicon}
                  imgPosition="right"
                  imgClass="lg:ml-14"
                />
                <AnimatePresence>
                  {priorityOpens && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="absolute right-0 top-12 z-20 shadow-md border border-neutral-300 rounded-md bg-[var(--color-bg-light-gray)] w-35"
                    >
                      <ReusableDropdown
                        items={SortDataOptions}
                        showIcons={false}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {loadingProducts ? (
              <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3">
                {[...Array(8)].map((_, i) => (
                  <RectangleSkeleton key={i} height={250} />
                ))}
              </div>
            ) : products?.length > 0 ? (
              <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3">
                {products.map((item: any) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    containerClass="bg-white"
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col justify-center items-center my-10">
                <img src={NotFound} alt="" />
                <p className="text-lg text-center text-gray-800 font-medium">
                  Products Not Found
                </p>
              </div>
            )}

            <FeedbackRatingModal
              isVisible={showRatingModal}
              onClose={handleCloseRatingModel}
              targetId={id || ""}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerDetail;
