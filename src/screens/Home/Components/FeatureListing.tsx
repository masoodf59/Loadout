import { arrowright, DownArrowWhite, NotFound } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import { useNavigate } from "react-router-dom";
import React, { useCallback, useEffect, useState } from "react";
import { GetFeatureProducts } from "@src/api/Services/HomeServices";
import SavedProductCard from "@src/components/ProductCard/SavedProductCard";
import { ToggleProduct } from "@src/api/Services/ProductServices";
import { toast } from "sonner";
import useUserStore from "@src/components/Store/UseAuthStore";
import SellModal from "@src/components/Modals/HeaderModal/SellModal";
import { useCategory } from "@src/hooks/UseCategory";
import { motion } from "framer-motion";

const SkeletonCard = () => (
  <motion.div
    initial={{ opacity: 0.4 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
    className="w-full h-[350px] bg-gray-200 rounded-xl"
  >
    <div className="h-1/2 bg-gray-100 rounded-t-xl"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 w-2/3 bg-gray-100 rounded"></div>
      <div className="h-4 w-1/2 bg-gray-100 rounded"></div>
      <div className="h-4 w-1/3 bg-gray-100 rounded"></div>
    </div>
  </motion.div>
);

const FeatureListing = () => {
  const navigate = useNavigate();
  const [sellModal, setSellModal] = useState(false);
  const { isLoggedIn } = useUserStore();
  const { setFeaturedFilter } = useCategory();
  const [visiblecount, setVisibleCount] = useState(5);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetAllFeatureProducts = useCallback(async () => {
    try {
      const resp = await GetFeatureProducts();
      if (resp?.success == true) {
        setProducts(resp?.payload?.records);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleOnClick = () => {
    setFeaturedFilter(true);
    navigate("/productcategory");
  };

  const handleToggleStatus = async (id: any) => {
    try {
      if (!isLoggedIn()) {
        return setSellModal(true);
      }
      const resp = await ToggleProduct({ product_id: id });
      if (resp?.success == true) {
        toast.success("Listing status updated successfully");
        GetAllFeatureProducts();
      }
    } catch (error) {
      throw error;
    }
  };

  const handleLoadMore = () => {
    setVisibleCount(products?.length);
  };

  useEffect(() => {
    GetAllFeatureProducts();
  }, []);

  return (
    <div className="pb-20 container px-2.5">
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />

      <div className="flex md:flex-row flex-col justify-between md:items-center lg:mb-10 mb-5">
        <p className="lg:text-4xl md:text-3xl text-3xl font-bold mb-2.5">
          Featured Listings
        </p>

        {products?.length > 0 && (
          <CommonButton
            label="All Featured Listings"
            right_icon={arrowright}
            onClick={handleOnClick}
            buttonContainerStyle="w-fit text-black items-center font-medium bg-[var(--color-bg-yellow)] lg:!p-3 lg:!px-6 p-2"
          />
        )}
      </div>
      {!loading && products?.length === 0 ? (
        <div className="flex flex-col justify-center items-center my-10">
          <img src={NotFound} alt="" />
          <p className="text-lg text-center text-gray-800 font-medium">
            Featured Listing Not Found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3">
          {loading
            ? [...Array(visiblecount)].map((_, i) => <SkeletonCard key={i} />)
            : products
                .slice(0, visiblecount)
                .map((item: any) => (
                  <SavedProductCard
                    key={item?.id}
                    item={item}
                    handleUpdateStatus={(id) => handleToggleStatus(id)}
                  />
                ))}
        </div>
      )}

      {!loading && visiblecount < products.length && (
        <div className="mt-6 text-center md:hidden flex justify-center">
          <CommonButton
            label="Load More"
            right_icon={DownArrowWhite}
            onClick={handleLoadMore}
            buttonContainerStyle="!w-fit text-white items-center font-medium bg-[#574E35] border border-[#FFFFFF33] px-7 py-3 rounded-6"
          />
        </div>
      )}
    </div>
  );
};

export default React.memo(FeatureListing);
