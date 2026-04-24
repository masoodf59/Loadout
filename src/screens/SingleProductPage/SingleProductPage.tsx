import {
  addItem,
  Crown,
  DummyUser,
  exporticon,
  flag,
  heart,
  heartFilled,
  infocircle,
  Messageicon,
  NotFound,
  proicon,
  UserIcon,
  verify,
} from "@components/Global/Icon";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ReactSVG } from "react-svg";
import CommonButton from "@components/Buttons/CommonButton";
import {
  GetAllProducts,
  GetMineProductDetail,
  ToggleProduct,
} from "@src/api/Services/ProductServices";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { StartChat } from "@src/api/Services/ChatServices";
import RatingStars from "@src/components/RatingStars/RatingStars";
import { format, formatDistanceToNow } from "date-fns";
import SavedProductCard from "@src/components/ProductCard/SavedProductCard";
import useUserStore from "@src/components/Store/UseAuthStore";
import SellModal from "@src/components/Modals/HeaderModal/SellModal";
import { getImage } from "@src/utils/GetImageUrl";
import { motion } from "framer-motion";
import AllImagesModal from "./AllImagesModel";

const ProductSkeleton = () => (
  <div className="space-y-4">
    <div className="flex items-center gap-3 w-[85%] mx-auto">
      <motion.div
        className="w-1/2 h-[380px] bg-gray-200 rounded-lg"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="w-1/2 h-[380px] bg-gray-200 rounded-lg"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
    </div>
    <div className="w-[85%] mx-auto flex flex-col gap-4">
      <motion.div
        className="w-2/3 h-6 bg-gray-200 rounded"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="w-2/3 h-6 bg-gray-200 rounded"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="w-2/3 h-6 bg-gray-200 rounded"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="w-1/2 h-4 bg-gray-200 rounded"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="w-full h-20 bg-gray-200 rounded"
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
    </div>
  </div>
);

const SingleProductPage = () => {
  const Navigate = useNavigate();
  const { id } = useParams();

  const { isLoggedIn, user } = useUserStore();
  const ImageUrl = import.meta.env.VITE_IMAGE_URL;
  const [productData, setProductData] = useState<any>(null);
  const [SimilarProduct, setSimiliarProducts] = useState([]);
  const [toggle, setToggle] = useState(false);
  const [sellModal, setSellModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [chatLoading, setChatLoading] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const FetchSingleProductDetail = useCallback(async () => {
    try {
      const resp = await GetMineProductDetail(id || "");
      if (resp?.success == true) {
        setProductData(resp?.payload || null);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }, [id]);

  console.log(productData, "kdjfhgkldfjglfhk");

  const FetchSimilarProduct = useCallback(async () => {
    const result = await GetAllProducts({
      minPrice: 0,
      maxPrice: 0,
      categoryId: Number(productData?.category_id || null),
      sellerRating: 0,
      currentPage: 1,
    });
    if (result?.success == true) {
      setSimiliarProducts(result?.payload?.records);
    }
  }, [productData]);

  const messageClick = async () => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    }
    setChatLoading(true);
    const payload = {
      receiver_id: productData?.creator?.id,
      product_id: Number(id),
    };
    const resp = await StartChat(payload);
    if (resp?.success == true) {
      Navigate("/chat", {
        state: { receiverId: Number(productData?.creator?.id) },
      });
      setChatLoading(false);
    } else {
      toast.error(resp?.message);
      setChatLoading(false);
    }
  };
  const ProfileClick = () => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    }
    Navigate(`/sellerDetail/${productData?.creator?.id}`);
  };
  const handleNavigateDetail = async (pId: any) => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    }
    const updatedStatus = !toggle;
    setToggle(updatedStatus);
    try {
      const payload = {
        product_id: pId,
      };
      const resp = await ToggleProduct(payload);
      if (resp?.success == true) {
        toast.success("Product status update successfully");
        FetchSingleProductDetail();
        FetchSimilarProduct();
      }
    } catch (error) {
      throw error;
    }
  };

  const handleToggleStatus = async () => {
    try {
      if (!isLoggedIn()) {
        return setSellModal(true);
      }
      const payload = {
        product_id: id,
      };
      const resp = await ToggleProduct(payload);
      if (resp?.success == true) {
        toast.success("Product status update successfully");
        FetchSingleProductDetail();
      }
    } catch (error) {
      throw error;
    }
  };

  const handleReportListing = () => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    } else {
      Navigate("/report-user", { state: productData?.id });
    }
  };

  useEffect(() => {
    FetchSingleProductDetail();
  }, []);

  useEffect(() => {
    if (productData?.category_id) {
      FetchSimilarProduct();
    }
  }, [productData]);

  if (loading && !productData)
    return (
      <div className="container px-2 py-10">
        <ProductSkeleton />
      </div>
    );
  if (!loading && !productData) {
    return (
      <>
        <div className="flex flex-col justify-center items-center my-10">
          <img src={NotFound} alt="" />
          <p className="text-lg text-center text-gray-800 font-medium">
            Data Not Found
          </p>
        </div>
      </>
    );
  }
  return (
    <div className="lg:px-0 px-1 md:mx-10 lg:mx-10">
      <AllImagesModal
        isVisible={isFullscreen}
        onClose={() => setIsFullscreen(false)}
        data={productData?.images}
      />
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
      <div className="detailSection">
        <nav className="my-8.5 text-sm text-gray-500">
          <Link to="/" className="hover:text-black">
            Home
          </Link>{" "}
          &gt;{" "}
          <span className="font-semibold text-black">{productData?.title}</span>
        </nav>

        <div className="grid xl:grid-cols-[60%_40%] grid-cols-1 gap-5 mb-20 lg:px-5 px-2">
          <div className="w-full grid grid-cols-1 md:grid-cols-[44%_56%] gap-2 lg:!h-[410px] ">
            <div className="lg:!h-[410px] md:!h-[400px] h-[300px] w-full">
              <img
                src={ImageUrl + productData?.images?.[0]?.image_url}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 grid-rows-2 gap-2 relative lg:h-[410px] h-[300px]  w-full">
              {productData?.images?.length > 1
                ? productData?.images
                    ?.slice(1, 5)
                    .map((img: any, index: number) => (
                      <div key={index} className="w-full">
                        <img
                          src={ImageUrl + img?.image_url}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    ))
                : Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="w-full h-full rounded-lg border border-gray-300 bg-gray-100"
                    ></div>
                  ))}
              <button
                onClick={() => setIsFullscreen(true)}
                className="absolute bottom-3 right-2 bg-black/70 text-white px-2 py-1 md:px-4 md:py-2 lg:px-4 lg:py-2 
                 rounded-md border border-yellow-300 text-sm hover:bg-black/80 transition cursor-pointer"
              >
                Show all images
              </button>
            </div>
          </div>

          <div>
            <div className="bg-[#FBF7EA] p-2 md:p-4 lg:p-5 rounded-lg space-y-3 lg:sticky  lg:!h-[410px] ">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={ProfileClick}
              >
                <img
                  src={getImage(productData?.creator?.image, DummyUser)}
                  alt="Seller"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="w-full flex flex-wrap justify-between items-center">
                  <div className="flex flex-col">
                    <p className="text-[16px] font-normal font-roboto text-gray-600">
                      Posted By
                    </p>
                    <p className="text-lg font-bold">
                      {" "}
                      {productData?.creator?.username
                        ? productData?.creator?.username
                        : "-"}
                    </p>
                  </div>
                  <div className="flex flex-col lg:justify-end lg:items-end justify-start items-start gap-2 mt-1">
                    <span className="text-xs md:px-2 py-0.5 rounded-full font-medium flex gap-1 items-center">
                      {productData?.creator?.avg_rating ? (
                        <span className=" text-[18px]">
                          <RatingStars
                            value={Math.round(productData?.creator?.avg_rating)}
                            isDisabled={true}
                          />
                        </span>
                      ) : (
                        ""
                      )}{" "}
                      {productData?.creator?.avg_rating > 0 && (
                        <>
                          (
                          {productData?.creator?.rating_count
                            ? productData?.creator?.rating_count
                            : 0}
                          )
                        </>
                      )}
                    </span>
                    <div className="flex gap-2">
                      <span className=" flex gap-1 items-center text-xs px-1 py-0.5 rounded-[11px] font-medium">
                        {productData?.creator?.green_subscriptions?.plan
                          ?.name === "Pro Seller" && (
                          <span className="bg-black text-white flex gap-1 items-center text-xs px-2 py-1 rounded-[11px] font-medium">
                            <ReactSVG src={Crown} /> Pro Seller
                          </span>
                        )}
                      </span>
                      {productData?.creator?.is_verified === true && (
                        <span className="bg-green-200 flex items-center gap-3 text-[14px] px-2 py-1 rounded-[11px] font-medium justify-center">
                          <ReactSVG src={verify} className="w-3 h-3 -mt-3" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full flex-wrap gap-2 flex justify-between text-sm mt-6">
                <div className="w-full sm:items-start lg:items-center md:justify-between flex md:flex-row flex-col rounded-md  lg:gap-2 gap-1 lg:p-1 px-1 py-3 lg:justify-between items-center text-center bg-[#F3EDDB] ">
                  <div className="w-full flex lg:gap-2 gap-1 lg:p-3 px-1 py-3 lg:justify-start lg:items-center text-center bg-[#F3EDDB] border-l-border-white">
                    <div className="bg-[#EEE4C7] rounded-full flex items-center justify-center w-[44px] h-[44px]">
                      <ReactSVG src={proicon} />
                    </div>
                    <div className="flex flex-col justify-start items-start">
                      <p className="text-gray-500 text-[1rem]">Member Since</p>
                      <p className="font-semibold text-[20px]">
                        {productData?.creator?.created_at
                          ? format(
                              new Date(productData?.creator?.created_at),
                              "yyyy",
                            )
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                  <p className="text-[#FFFFFF] h-1/2 border-r-2 mt-auto mb-auto"></p>
                  <div className="w-full flex lg:gap-2 gap-1 lg:p-3 px-1 py-3 lg:justify-center lg:items-center text-center bg-[#F3EDDB] border-l-border-white">
                    <div className="bg-[#EEE4C7] rounded-full flex items-center justify-center w-[44px] h-[44px]">
                      <ReactSVG src={addItem} />
                    </div>
                    <div className="flex flex-col justify-start items-start">
                      <p className="text-gray-500 text-[1rem]">Active Posts</p>
                      <p className="font-semibold text-[20px]">
                        {" "}
                        {productData?.creator?.active_product_count}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mt-6">
                <CommonButton
                  label="View Profile"
                  onClick={ProfileClick}
                  left_icon={UserIcon}
                  buttonContainerStyle="lg:!px-5  lg:!w-full text-black font-semibold justify-center border border-[#556B2F]"
                />
                {productData?.creator?.id === user?.id ? (
                  ""
                ) : (
                  <CommonButton
                    label="Message Now"
                    left_icon={Messageicon}
                    onClick={messageClick}
                    disabled={chatLoading}
                    buttonContainerStyle="lg:!px-5 lg:!w-full  text-white font-semibold justify-center bg-[#7F5B3B]"
                  />
                )}
              </div>

              <div className="bg-[#FFDEDE] text-sm  p-3 rounded-md mt-5">
                <div className="flex  justify-start gap-1">
                  <ReactSVG src={infocircle} />
                  <p className=" font-bold font-khula text-[18px] text-gray-800">
                    {" "}
                    Disclaimer
                  </p>
                </div>
                <p className="text-gray-700 text-[15px]">
                  Payment & delivery are handled directly between buyer and
                  seller. Loadout doesn’t process payments or shipments. Always
                  follow local, state, and federal laws.
                </p>
              </div>
            </div>
            <p
              onClick={handleReportListing}
              className="flex items-center gap-1 justify-end text-right text-xs text-gray-800 font-semibold cursor-pointer mt-2"
            >
              <ReactSVG src={flag} /> Report This Listing
            </p>
          </div>
          <div>
            <div className="w-full flex flex-wrap justify-between items-center mb-5 mt-10">
              <p className="font-khula !font-bold  !text-6xl  text-[#FDC700]">
                ${productData?.price}
              </p>
              <div className=" flex items-center gap-3">
                {" "}
                <ReactSVG
                  src={productData?.like == false ? heart : heartFilled}
                  className=" cursor-pointer rounded-[100%] p-2.5 border border-[#25252566]"
                  onClick={handleToggleStatus}
                />
                <ReactSVG
                  src={exporticon}
                  className="bg-white cursor-pointer rounded-[100%] p-2.5 border border-[#25252566]"
                />
              </div>
            </div>
            <p className="font-bold font-roboto lg:text-[40px] text-[28px] text-[#252525] leading-[100%]">
              {productData.title}
            </p>

            <div className="flex flex-wrap gap-5 my-4">
              <span className="flex items-center gap-2 font-roboto text-[16px] font-normal">
                Posted:{" "}
                <span className="bg-[#E5EDF8] py-0.5 px-3 rounded">
                  {productData?.created_at
                    ? formatDistanceToNow(new Date(productData.created_at), {
                        addSuffix: true,
                      }).replace("about ", "")
                    : "N/A"}
                </span>
              </span>
              <span className="flex items-center gap-2 font-roboto text-[16px] font-normal">
                Category:{" "}
                <span className="bg-[#E5EDF8] py-0.5 px-3 rounded">
                  {productData?.category?.name}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2 font-roboto text-[16px] font-normal mb-4">
              Zip Code:
              <span className="bg-[#E5EDF8] py-0.5 px-1 rounded">
                {productData?.zip_code}
              </span>
            </div>
            <span className="flex flex-wrap items-center gap-2 font-roboto text-[16px] font-normal">
              Payment/Shipping:{" "}
              <span className="bg-[#E5EDF8] py-0.5 px-1 rounded capitalize">
                <p>{productData?.shipping_terms?.join(", ")}</p>
              </span>
            </span>
            <p className="text-[#252525] font-khula font-bold text-[24px] mt-4">
              Description
            </p>
            <p className="text-[#252525CC] font-roboto font-normal text-[16px]">
              {productData?.description}
            </p>
            <div className=" my-6 py-6 border border-y-[#0000001A] border-x-0">
              <p className="text-[#252525] font-khula font-bold text-[20px]">
                Additional Terms
              </p>
              {productData?.what_include ? (
                <span className="text-[#252525CC] font-roboto font-normal text-[16px] bg-[#F4F9EB] py-0.5 px-1 rounded">
                  {productData?.what_include}
                </span>
              ) : (
                "-"
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full py-6 flex flex-col bg-[#F9F7F3] my-10">
        <h3 className="text-center">Similar Listings</h3>
        {SimilarProduct?.length == 0 ? (
          <>
            <div className="flex flex-col justify-center items-center my-10">
              <img src={NotFound} alt="" />
              <p className="text-lg text-center text-gray-800 font-medium">
                Listings Not Found
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 grid-cols-1920 xl:grid-cols-5 gap-4 container">
              {SimilarProduct.slice(0, 4).map((item: any) => (
                <SavedProductCard
                  key={item.id}
                  item={item}
                  handleUpdateStatus={(id: any) => handleNavigateDetail(id)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SingleProductPage;
