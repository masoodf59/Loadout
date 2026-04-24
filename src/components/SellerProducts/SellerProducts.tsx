import { GetSellerPostData } from "@src/api/Services/MyProfileServices";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import ReusableDropdown from "../DropDown/ReusableDropdown";
import { PrimaryButton } from "../Buttons/PrimaryButton";
import { NotFound, UDownicon } from "../Global/Icon";
import ProductCard from "../ProductCard/ProductCard";

const RectangleSkeleton = ({ height = 200, width = "100%" }) => (
  <div
    className="bg-gray-200 animate-pulse rounded-md"
    style={{ height: `${height}px`, width }}
  ></div>
);

export default function SellerAllProducts() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [filterValue, setFilterValue] = useState("");
  const [priorityOpens, setPriorityOpens] = useState(false);
  const { id } = useParams();
  const sortRef = useRef<HTMLDivElement>(null);

  const GetAllFeatureProducts = async () => {
    setLoadingProducts(true);
    const resp = await GetSellerPostData(id, filterValue);
    if (resp?.success) {
      setProducts(resp?.payload?.records);
    }
    setLoadingProducts(false);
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

  const SortDataOptions = [
    { label: "All", onClick: handleItemsAll },
    { label: "Sold", onClick: handleItemsSold },
    { label: "Active", onClick: handleItemsActive },
  ];

  useEffect(() => {
    GetAllFeatureProducts();
  }, [id, filterValue]);
  return (
    <>
      <div className="w-full py-20 lg:px-[50px] px-[20px] flex flex-col bg-[#F9F7F3] my-10">
        <div className="container">
          <div className="flex lg:flex-row justify-between flex-col mb-8">
            <h3 className="font-khula font-bold lg:text-[40px] text-[28px] text-center text-[#252525] mb-3">
              Seller’s Post
            </h3>
            {products?.length > 0 && (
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
                      className="absolute right-0 top-16 z-20 shadow-md border border-neutral-300 rounded-md bg-[var(--color-bg-light-gray)] w-70"
                    >
                      <ReusableDropdown
                        items={SortDataOptions}
                        showIcons={false}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {loadingProducts ? (
            <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3">
              {[...Array(8)].map((_, i) => (
                <RectangleSkeleton key={i} height={400} />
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
        </div>
      </div>
    </>
  );
}
