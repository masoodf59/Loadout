import ProductCard from "@components/ProductCard/ProductCard";
import { Link, useNavigate } from "react-router-dom";
import { NotFound, UDownicon } from "@components/Global/Icon";
import { useCallback, useEffect, useRef, useState } from "react";
import Pagination from "@components/Pagination/Pagination";
import { GetAllProducts } from "@src/api/Services/ProductServices";
import { toast } from "sonner";
import { useCategory } from "@src/hooks/UseCategory";
import SidebarFiltersSection from "./Components/SidebarFilters";
import { useZipCode } from "@src/hooks/UseZipCode";
import { AnimatePresence, motion } from "framer-motion";
import { PrimaryButton } from "@src/components/Buttons/PrimaryButton";
import ReusableDropdown from "@src/components/DropDown/ReusableDropdown";
import useUserStore from "@src/components/Store/UseAuthStore";
import SellModal from "@src/components/Modals/HeaderModal/SellModal";

const SkeletonCard: React.FC<{ width?: string; height?: string }> = ({
  width = "100%",
  height = "350px",
}) => (
  <motion.div
    className="bg-gray-200 rounded-lg"
    style={{ width, height }}
    initial={{ opacity: 0.3 }}
    animate={{ opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 1.2, repeat: Infinity }}
  />
);

const ProductCategory = () => {
  const sortRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { selectedCategoryData, isFeaturedFilter, searchQuery } = useCategory();
  const { zipCodeData, zipLocationData } = useZipCode();
  const { isLoggedIn, user } = useUserStore();
  const [selectedCategory, setSelectedCategory] = useState<number>(
    selectedCategoryData?.id || 0,
  );
  const [categoryName, setCategoryName] = useState<any>(
    selectedCategoryData || "",
  );
  const [priceRange, setPriceRange] = useState([0, 0]);
  const [rating, setRating] = useState(0);
  const [zipCode, setZipCodeLocal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [allProducts, setAllProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [featured, setFeatured] = useState("");
  const [loading, setLoading] = useState(true);
  const [priorityOpens, setPriorityOpens] = useState(false);
  const [filterValue, setFilterValue] = useState("Newest");
  const [filterData, setFilterData] = useState("created_at:desc");
  const ITEMS_PER_LOAD = 5;
  const MAX_ITEMS = 50; // per cycle limit
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const [cycleLimit, setCycleLimit] = useState(MAX_ITEMS);
  const [hasReachedLimit, setHasReachedLimit] = useState(false);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const visibleProducts = allProducts?.slice(0, visibleCount);
  const [sellModal, setSellModal] = useState(false);

  const FetchAllProductsData = useCallback(async () => {
    setLoading(true);

    const payload: any = {
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      categoryId: selectedCategory || selectedCategoryData?.id || 0,
      sellerRating: rating,
      currentPage: currentPage,
      isFeatured: isFeaturedFilter ? "featured" : featured,
      zipCode: Number(zipLocationData?.zipCode || 0),
      sort: filterData || "",
    };

    if (searchQuery) payload.search = searchQuery || "";

    if (
      (zipLocationData?.lat && zipLocationData?.lng) ||
      zipLocationData?.distance
    ) {
      payload.lat = zipLocationData.lat || "";
      payload.lng = zipLocationData.lng || "";
      payload.distance = zipLocationData.distance || "";
    }

    try {
      const resp = await GetAllProducts(payload);
      if (resp?.success) {
        let products = resp?.payload?.records || [];
        if (searchQuery && searchQuery.trim()) {
          products = products.filter((product: any) =>
            product.title.toLowerCase().includes(searchQuery.toLowerCase()),
          );
        }
        setAllProducts(products);
        setTotalPages(resp?.payload?.totalPages);
      } else {
        toast.error(resp?.message);
      }
    } catch (error: any) {
      const errorMessage = error?.response
        ? error?.response?.data?.message
        : error?.message;
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [
    selectedCategory,
    rating,
    priceRange,
    currentPage,
    zipCode,
    zipCodeData,
    zipLocationData,
    featured,
    isFeaturedFilter,
    searchQuery,
    filterData,
  ]);

  const handleItemsNewest = () => {
    setPriorityOpens(false);
    setFilterValue("Newest");
    setFilterData("created_at:desc");
  };
  const handleItemsOldest = () => {
    setPriorityOpens(false);
    setFilterValue("Oldest");
    setFilterData("created_at:asc");
  };
  const handleHighestPrice = () => {
    setPriorityOpens(false);
    setFilterValue("Highest");
    setFilterData("price:desc");
  };
  const handleLowestPrice = () => {
    setPriorityOpens(false);
    setFilterValue("Lowest");
    setFilterData("price:asc");
  };
  const handleAll = () => {
    setPriorityOpens(false);
    setFilterValue("All");
    setFilterData("");
  };

  const SortDataOptions = [
    { label: "All", onClick: handleAll },
    { label: "Newest", onClick: handleItemsNewest },
    { label: "Oldest", onClick: handleItemsOldest },
    { label: "Highest Price", onClick: handleHighestPrice },
    { label: "Lowest Price", onClick: handleLowestPrice },
  ];

  useEffect(() => {
    if (selectedCategoryData?.id) {
      setSelectedCategory(selectedCategoryData?.id);
      setCategoryName(selectedCategoryData);
    } else {
      setSelectedCategory(0);
      setCategoryName("");
    }
  }, [selectedCategoryData]);

  useEffect(() => {
    FetchAllProductsData();
  }, [
    selectedCategory,
    rating,
    priceRange,
    currentPage,
    zipCode,
    zipCodeData,
    zipLocationData,
    featured,
    isFeaturedFilter,
    searchQuery,
    filterData,
  ]);

  const handleOnClick = () => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    } else {
      navigate("/addPost");
    }
  };

  const handleShowMore = () => {
    const newLimit = cycleLimit + MAX_ITEMS;

    setCycleLimit(newLimit);
    setHasReachedLimit(false);
    setVisibleCount((prev) => prev + ITEMS_PER_LOAD);
  };

  useEffect(() => {
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          visibleCount < allProducts.length &&
          !hasReachedLimit
        ) {
          setVisibleCount((prev) => {
            const next = prev + ITEMS_PER_LOAD;

            if (next >= cycleLimit) {
              setHasReachedLimit(true);
              return cycleLimit;
            }

            return next;
          });
        }
      },
      { threshold: 1 },
    );

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [visibleCount, allProducts, cycleLimit, hasReachedLimit]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setPriorityOpens(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="container pt-15 pb-20 lg:px-0 px-5">
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
      <nav className="mb-8.5 text-sm text-gray-500">
        <Link to="/">Home</Link> &gt;{" "}
        <span className="text-black">
          <Link to="/productcategory">
            <strong>Listings</strong>{" "}
          </Link>
        </span>
      </nav>

      <div className="flex flex-col flex-1 md:items-start md:flex-row lg:gap-6 md:gap-3">
        <SidebarFiltersSection
          setCategoryData={setSelectedCategory}
          setFeatured={setFeatured}
          setRatingData={setRating}
          setPriceData={setPriceRange}
          setZipCodeData={setZipCodeLocal}
          allProducts={allProducts}
          setCategoryName={setCategoryName}
          categoryInfo={selectedCategoryData}
        />

        <div className="flex flex-col justify-center w-full">
          <div className="w-full flex lg:flex-row flex-col justify-between items-center mb-4">
            <p className="w-full flex items-center flex-wrap gap-1 text-[20px] mb-2 lg:text-[30px] md:text-[24px] text-[#252525] font-roboto font-normal md:pt-0 pt-5">
              Showing Results For:
              <span className="font-bold flex flex-row gap-2 flex-wrap text-md">
                {(() => {
                  const values = [];

                  if (
                    !searchQuery &&
                    !categoryName &&
                    !isFeaturedFilter &&
                    !zipLocationData
                  ) {
                    values.push("All");
                  }
                  if (zipLocationData?.zipCode) {
                    values.push(`Zipcode ${zipLocationData.zipCode}`);
                  }
                  if (zipLocationData?.distance) {
                    values.push(`${zipLocationData.distance}mi`);
                  }
                  if (searchQuery) values.push(searchQuery);
                  if (categoryName?.name) values.push(categoryName.name);
                  if (isFeaturedFilter) values.push("Featured");
                  return values.join(", ");
                })()}
              </span>
            </p>
            <div
              ref={sortRef}
              className="relative flex items-center gap-2 w-full md:w-50 lg:w-50"
            >
              <p className="lg:text-start w-20  md:w-25 lg:w-25">Sort By:</p>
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

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              {Array.from({ length: 9 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : visibleProducts?.length > 0 ? (
            <>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-3 ">
                {visibleProducts.map((item: any) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
              {visibleCount < MAX_ITEMS &&
                visibleCount < allProducts.length && (
                  <div ref={loaderRef} className="h-10" />
                )}
            </>
          ) : (
            <div className="flex flex-col justify-center items-center md:h-100">
              <img src={NotFound} alt="" />
              <p className="text-lg text-center text-gray-800 font-medium">
                Listings Not Found
              </p>
            </div>
          )}
        </div>
      </div>

      {hasReachedLimit && visibleCount < allProducts.length && (
        <div className="flex justify-center mt-6">
          <button
            onClick={handleShowMore}
            className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition"
          >
            Show More
          </button>
        </div>
      )}
      <div className="bg-gray-900 text-white rounded-lg p-5 mt-10 text-center block md:hidden lg:hidden w-[85%] sm:w-[78%] md:w-[80%] lg:w-[85%] mx-auto">
        <p className="text-[18px] font-khula font-semibold mb-2">
          Want to see your stuff here?
        </p>
        <p className="text-sm text-gray-300 mb-4">
          Post your listing, message buyers, and make the deal—on your terms
        </p>
        <button
          disabled={user?.is_baned === true}
          className={`w-full ${
            user?.is_baned === true
              ? "bg-gray-200 text-gray-300 cursor-not-allowed"
              : " bg-white text-black cursor-pointer"
          } font-semibold px-4 py-2 rounded-md hover:bg-gray-100 `}
          onClick={handleOnClick}
        >
          Start Selling
        </button>
      </div>
    </div>
  );
};

export default ProductCategory;
