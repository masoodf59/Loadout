import { collapsDown, collapsUp, plus } from "@components/Global/Icon";
import { GetAllCategories } from "@src/api/Services/CategoryServices";
import { useCategory } from "@src/hooks/UseCategory";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { RiResetLeftLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { ReactSVG } from "react-svg";
import debounce from "lodash/debounce";
import useUserStore from "@src/components/Store/UseAuthStore";
import MapView from "@src/components/Mapbox/MapView";
import { useZipCode } from "@src/hooks/UseZipCode";
import SellModal from "@src/components/Modals/HeaderModal/SellModal";
import { toast } from "sonner";
import MapboxAddressInput from "@src/components/Mapbox/MapboxAddressInput";

interface CollapsibleSectionProps {
  title: string;
  children: ReactNode;
  mainContainerStyle?: string;
  myStyle?: string;
  iconOpen?: ReactNode;
  iconClose?: ReactNode;
  showDivider?: boolean;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  children,
  mainContainerStyle,
  myStyle,
  iconOpen,
  iconClose,
  showDivider = true,
}) => {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)"); // lg breakpoint

    const handleChange = () => {
      setOpen(mediaQuery.matches);
    };
    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);
  return (
    <div
      className={`flex flex-col gap-2 border border-[#BEBEBE] rounded-12 ${mainContainerStyle}`}
    >
      <button
        className={`p-3 flex justify-between items-center w-full text-[20px] font-normal font-khula text-gray-700 hover:text-gray-900 ${myStyle}`}
        onClick={() => setOpen(!open)}
      >
        <span>{title}</span>
        {open ? iconOpen : iconClose}
      </button>
      {open && <div className="px-2 mt-2">{children}</div>}
      {showDivider && (
        <hr className="border border-[#CCCCCC] border-x-0 border-t-0 border-b my-4" />
      )}
    </div>
  );
};

const SidebarFiltersSection = ({
  setCategoryData,
  setFeatured,
  setRatingData,
  setPriceData,
  setZipCodeData,
  setCategoryName,
  categoryInfo,
}: any) => {
  const navigate = useNavigate();
  const { isLoggedIn, user } = useUserStore();
  const { setZipLocationData, setZipCode, zipLocationData } = useZipCode();
  const [sellModal, setSellModal] = useState(false);
  const {
    setSelectedCategory,
    isFeaturedFilter,
    setFeaturedFilter,
    setSearchQuery,
  } = useCategory();
  const [selectedCategory, setSelectedCategoryData] = useState<number>(0);
  const [allCategories, setAllCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 0]);
  const [rating, setRating] = useState(0);
  const [isFeature, setIsFeature] = useState(false);
  const [distance, setDistance] = useState<number>(
    Number(zipLocationData?.distance || 0),
  );
  const [zip, setZip] = useState(zipLocationData?.zipCode || "");
  const [coordinates, setCoordinates] = useState<{
    lat: string;
    lng: string;
  } | null>(null);
  const distanceOptions = [0, 50, 100, 250, 500, 1000];

  const FetchAllCategoriesData = async () => {
    const resp = await GetAllCategories();
    if (resp?.success === true) {
      const newData = resp?.payload?.records?.map((val: any) => ({
        name: val?.name,
        id: val?.id,
        count: val?.count,
      }));
      setAllCategories(newData);
    }
  };

  const debouncedSearch = useMemo(
    () =>
      debounce((value: number) => {
        setZipCodeData(value);
      }, 1000),
    [],
  );
  const debouncedPriceUpdate = useMemo(
    () =>
      debounce((newRange: [number, number]) => {
        setPriceData(newRange);
      }, 1000),
    [setPriceData],
  );

  const handleChangeDistance = (e: any) => {
    const newDistance = Number(e.target.value);
    if (!zipLocationData) {
      toast.error("zipcode is required");
      return;
    }
    setDistance(newDistance);
    setZipLocationData({
      ...zipLocationData,
      distance: newDistance,
    });
  };

  const handlePriceChange = (index: number, value: number) => {
    const newRange: [number, number] =
      index === 0 ? [value, priceRange[1]] : [priceRange[0], value];
    setPriceRange(newRange);
    debouncedPriceUpdate(newRange);
  };

  const handleFeatureCheck = () => {
    const newValue = !isFeature;
    setIsFeature(newValue);
    setFeaturedFilter(!isFeaturedFilter);
    setFeatured(newValue ? "featured" : "");
  };

  const handleSliderChange = (value: number) => {
    const newRange: [number, number] = [0, value];
    setPriceRange(newRange);
    debouncedPriceUpdate(newRange);
  };

  const handleResetCategories = () => {
    setSearchQuery("");
    setSelectedCategoryData(0);
    setSelectedCategory(null);
    setCategoryData(0);
    setCategoryName(null);
    setIsFeature(false);
    setFeatured("");
    setFeaturedFilter(false);
    setZipLocationData(null);
    setZipCode(null);
  };

  const handleResetPrice = () => {
    setPriceRange([0, 0]);
    setPriceData([0, 0]);
    setSearchQuery("");
  };

  const handleResetZip = () => {
    setZipCodeData(0);
    setCoordinates(null);
    setDistance(0);
    setSearchQuery("");
    setZipLocationData(null);
    setZip("");
  };
  const handleResetStars = () => {
    setRating(0);
    setRatingData(0);
    setSearchQuery("");
  };
  const toggleCategory = (val: any) => {
    setSelectedCategoryData(val?.id);
    setCategoryName(val);
    setCategoryData(val?.id);
  };

  const handleOnClick = () => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    } else {
      navigate("/addPost");
    }
  };

  const handleMapboxSelect = (data: {
    zip_code: string;
    lat: string;
    lng: string;
  }) => {
    setZipLocationData({
      zipCode: data?.zip_code,
      lat: data?.lat,
      lng: data?.lng,
      distance: distance,
    });
    setCoordinates({ lat: data?.lat, lng: data?.lng });
  };
  useEffect(() => {
    if (categoryInfo) {
      setSelectedCategoryData(categoryInfo?.id);
    }
    FetchAllCategoriesData();
  }, [categoryInfo]);

  useEffect(() => {
    if (isFeaturedFilter) {
      setIsFeature(true);
      setFeatured("featured");
    }
  }, [isFeaturedFilter]);

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  useEffect(() => {
    setDistance(Number(zipLocationData?.distance || 0));
    setZip(zipLocationData?.zipCode || "");
    setCoordinates({
      lat: zipLocationData?.lat || "",
      lng: zipLocationData?.lng || "",
    });
  }, [zipLocationData]);

  return (
    <div className="w-full md:w-65 lg:w-80 bg-white">
      <CollapsibleSection
        title=" All Filters"
        myStyle="bg-[#1F2937] !text-white !hover:text-gray rounded-t-12"
        iconOpen={<ReactSVG src={plus} />}
        iconClose={<ReactSVG src={plus} />}
        showDivider={false}
      >
        <div
          className="flex items-center gap-1 justify-end cursor-pointer"
          onClick={handleResetCategories}
        >
          <RiResetLeftLine size={14} />
          <button className="font-medium text-sm cursor-pointer">All</button>
        </div>

        <CollapsibleSection
          title="Featured"
          mainContainerStyle="!border-none"
          myStyle="!p-1 !text-[18px]"
          iconOpen={<ReactSVG src={collapsDown} />}
          iconClose={<ReactSVG src={collapsUp} />}
        >
          <label className="flex items-center space-x-2 mb-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={isFeature == true}
              onChange={handleFeatureCheck}
              className="form-checkbox"
            />
            <span>Featured</span>
          </label>
        </CollapsibleSection>
        <div
          className="flex items-center gap-1 justify-end cursor-pointer"
          onClick={handleResetCategories}
        >
          <RiResetLeftLine size={14} />
          <button className="font-medium text-sm cursor-pointer">Any</button>
        </div>

        <CollapsibleSection
          title="Categories"
          mainContainerStyle="!border-none"
          myStyle="!p-1 !text-[18px]"
          iconOpen={<ReactSVG src={collapsDown} />}
          iconClose={<ReactSVG src={collapsUp} />}
        >
          {allCategories?.map((cat: any) => {
            return (
              <label
                key={cat.id}
                className="flex items-center space-x-2 mb-2 text-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCategory === cat?.id}
                  onChange={() => toggleCategory(cat)}
                  className="form-checkbox"
                />
                <span>
                  {cat.name} ({cat?.count || 0})
                </span>
              </label>
            );
          })}
        </CollapsibleSection>
        <div
          className="flex items-center gap-1 justify-end cursor-pointer"
          onClick={handleResetPrice}
        >
          <RiResetLeftLine size={14} />
          <button className="font-medium text-sm cursor-pointer">Any</button>
        </div>
        <CollapsibleSection
          title="Price"
          mainContainerStyle="!border-none"
          myStyle="!p-1 !text-[18px]"
          iconOpen={<ReactSVG src={collapsDown} />}
          iconClose={<ReactSVG src={collapsUp} />}
        >
          <p className="text-xs text-gray-500 mb-1">
            The highest price is ${priceRange[1]}
          </p>
          <input
            type="range"
            min="0"
            max="10000"
            step="0.01"
            value={priceRange[1]}
            onChange={(e) => handleSliderChange(parseFloat(e.target.value))}
            className="w-full range-green"
          />
          <div className="flex space-x-2 mt-2 text-sm">
            <input
              type="number"
              min="0"
              max="10000"
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(0, parseFloat(e.target.value))}
              className="w-1/2 border p-1 rounded"
            />
            <input
              type="number"
              min="0"
              max="10000"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(1, parseFloat(e.target.value))}
              className="w-1/2 border p-1 rounded"
            />
          </div>
        </CollapsibleSection>
        <div
          className="flex items-center gap-1 justify-end cursor-pointer"
          onClick={handleResetZip}
        >
          <RiResetLeftLine size={14} />
          <button className="font-medium text-sm cursor-pointer">Any</button>
        </div>
        <CollapsibleSection
          title="Search By Zip/Distance"
          mainContainerStyle="!border-none"
          myStyle="!p-1 !text-[18px]"
          iconOpen={<ReactSVG src={collapsDown} />}
          iconClose={<ReactSVG src={collapsUp} />}
        >
          <div className="relative flex items-center flex-col md:flex-row lg:flex-row gap-2">
            <MapboxAddressInput
              placeholder="Search By Zip"
              onSelect={(data: any) => handleMapboxSelect(data)}
              zip={zip}
              setZip={(value: any) => setZip(value)}
              className=" placeholder:text-sm border border-gray-100 placeholder:text-gray-500 !py-1 text-gray-500 font-medium md:w-50 lg:w-50 rounded-lg"
            />

            <select
              value={distance}
              onChange={(e) => handleChangeDistance(e)}
              className="border w-full lg:w-30 border-gray-300 rounded-md p-[7px] text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
            >
              {distanceOptions?.map((d: any) => (
                <option key={d} tabIndex={0} value={d} disabled={d === 0}>
                  {d == 0 ? "distance" : d} {d == 0 ? "" : "mi"}
                </option>
              ))}
            </select>
          </div>

          {coordinates?.lat !== "" && (
            <MapView coordinates={coordinates} distance={distance} />
          )}
        </CollapsibleSection>

        <div
          className="flex items-center gap-1 justify-end cursor-pointer"
          onClick={handleResetStars}
        >
          <RiResetLeftLine size={14} />
          <button className="font-medium text-sm cursor-pointer">Any</button>
        </div>
        <CollapsibleSection
          title="Minimum Seller Star Rating"
          mainContainerStyle="!border-none pb-6"
          myStyle="!p-1 !text-[18px]"
          iconOpen={<ReactSVG src={collapsDown} />}
          iconClose={<ReactSVG src={collapsUp} />}
          showDivider={false}
        >
          <div className="space-y-1">
            {[5, 4, 3, 2, 1].map((star) => (
              <label key={star} className="flex items-center space-x-2 text-sm">
                <input
                  type="radio"
                  name="rating"
                  checked={rating === star}
                  onChange={() => {
                    setRating(star);
                    setRatingData(star);
                  }}
                />
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={i < star ? "text-yellow-400" : "text-gray-300"}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </label>
            ))}
          </div>
        </CollapsibleSection>
      </CollapsibleSection>

      <div className="bg-gray-900 text-white rounded-lg p-5 mt-4 text-center hidden md:block lg:block">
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
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
    </div>
  );
};

export default SidebarFiltersSection;
