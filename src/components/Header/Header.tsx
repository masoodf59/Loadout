import CommonButton from "@components/Buttons/CommonButton";
import { PrimaryButton } from "@components/Buttons/PrimaryButton";
import {
  CartBlack,
  DownArrow,
  DownArrowWhite,
  DummyUser,
  heart,
  LoadOut,
  LoginIcon,
  Logout,
  MessageBlack,
  NotFound,
  SearchBlackIcon,
  ShopIcon,
  Transaction,
} from "@components/Global/Icon";
import Searchbar from "@components/Searchbar/Searchbar";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ReactSVG } from "react-svg";
import { useBreakpoint } from "@src/hooks/UseBreakPoint";
import MobileSidebar from "../MobileSidebar/MobileSidebar";
import useUserStore from "../Store/UseAuthStore";
import { fetchCategories } from "@src/api/Services/PostProduct";
import { useCategory } from "@src/hooks/UseCategory";
import { GetAllProducts } from "@src/api/Services/ProductServices";
import useDebounce from "@src/hooks/UseDebounce";
import { getImage } from "@src/utils/GetImageUrl";
import { socket } from "@src/Socket";
import SellModal from "../Modals/HeaderModal/SellModal";
import {
  AllNotificationRead,
  fetchNotifications,
  SingleReadNotification,
} from "@src/api/Services/NotificationSevices";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { GoBell } from "react-icons/go";
import { MdOutlineArrowForward } from "react-icons/md";
import { IoMenu, IoWarning } from "react-icons/io5";
import { useZipCode } from "@src/hooks/UseZipCode";
import { CgProfile } from "react-icons/cg";
import { StartChat } from "@src/api/Services/ChatServices";
import MapboxAddressInput from "@src/components/Mapbox/MapboxAddressInput";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import { IoMdArrowDropdown } from "react-icons/io";
import { TbBrandGoogleAnalytics } from "react-icons/tb";

interface HeaderProps {
  headerMenu?: { label: string; href: string }[];
}

const Header: React.FC<HeaderProps> = (): any => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setZipCode, setZipLocationData, zipLocationData } = useZipCode();
  const [sellModal, setSellModal] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [messages, setMessages] = useState<any>([]);
  const [messagesCount, setMessagesCount] = useState(0);
  const { isLoggedIn, user, logout } = useUserStore();
  const {
    setSelectedCategory,
    setSearchQuery,
    searchQuery,
    clearSearchStates,
  } = useCategory();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [categoriesData, setCategoriesData] = useState<any[]>([]);
  const debouncedValue = useDebounce(searchValue, 1000);
  const [showDropDown, setShowDropDown] = useState(false);
  const [distance, setDistance] = useState<number | "">(
    Number(zipLocationData?.distance || 0),
  );
  const [zip, setZip] = useState(zipLocationData?.zipCode || "");
  const [zipLat, setZipLat] = useState<any>(zipLocationData?.lat || "");
  const [zipLng, setZipLng] = useState<any>(zipLocationData?.lng || "");
  const distanceOptions = [50, 100, 250, 500, 1000];
  const [showZipDropdown, setShowZipDropdown] = useState(false);
  const [showDistanceDropdown, setShowDistanceDropdown] = useState(false);
  const [showDistanceSmallDropdown, setShowDistanceSmallDropdown] =
    useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const smalldropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const toggleDropdown = () => {
    setShowDropDown((prev) => !prev);
  };
  const messageDropdown = () => {
    setMessagesOpen(true);
  };
  const categoryDropdown = () => {
    setShowCategories((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowDropDown(false);
        setShowDistanceDropdown(false);
        setMessagesOpen(false);
        setShowCategories(false);
      }
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDistanceDropdown(false);
        setShowDistanceSmallDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filterProducts = products.filter((val) =>
    val.title.toLowerCase().includes(searchValue.toLowerCase()),
  );

  const getAllNotifications = useCallback(async () => {
    const resp = await fetchNotifications();
    if (resp?.success === true) {
      const newResp = resp?.payload?.records?.map((val: any) => {
        return {
          id: val?.id,
          chat_id: val?.chat_id,
          user_id: val?.user_id,
          sender_id: val?.sender_id,
          label: val?.type,
          text: val?.message,
          is_read: val?.is_read,
          date: formatDistanceToNow(val?.created_at, {
            addSuffix: true,
          }),
        };
      });
      setMessages(newResp);
    }
  }, [isLoggedIn(), messagesOpen]);

  const getCategories = async () => {
    try {
      const res = await GetAllProducts({
        minPrice: 0,
        maxPrice: 0,
        categoryId: 0,
        sellerRating: 0,
        currentPage: 1,
        zipCode: 0,
        isFeatured: "",
        lat: "",
        lng: "",
        distance: "",
        search: "",
        sort: "",
        ...(debouncedValue ? { search: debouncedValue } : {}),
      });
      setProducts(res?.payload?.records || []);
    } catch (err) {
      throw err;
    }
  };

  const handleNavigateChat = async (userId: any) => {
    if (!userId) {
      navigate("/chat");
      setMessagesOpen(false);
      return;
    }
    const payload = {
      receiver_id: userId,
    };
    const resp = await StartChat(payload);
    if (resp?.success === true) {
      setMessagesOpen(false);
      navigate("/chat", { state: { receiverId: userId } });
    } else {
      toast.error(resp?.message);
    }
  };

  const handleNotificationRead = async (
    id: any,
    receiverId: any,
    is_read: boolean,
  ) => {
    try {
      if (is_read == true) {
        handleNavigateChat(receiverId);
        return;
      } else {
        const resp = await SingleReadNotification(id);
        if (resp?.success == true) {
          getAllNotifications();
          setMessagesOpen(false);
          handleNavigateChat(receiverId);
        }
      }
    } catch (error) {
      throw error;
    } finally {
      setMenuOpen(false);
    }
  };

  const handleMarkAll = async () => {
    const messagesId = messages?.map((val: any) => val?.id);
    setMessagesOpen(false);
    const payload = {
      ids: messagesId,
    };
    const resp = await AllNotificationRead(payload);
    if (resp?.success == true) {
      getAllNotifications();
    } else {
      toast.error(resp?.message);
    }
  };

  const handleSearchClick = () => {
    const noInput =
      !searchValue?.trim() && !zip && !zipLat && !zipLng && !distance;
    if (noInput) {
      return;
    }

    if (zip && !distance) {
      return toast.error("Distance is required");
    }
    if (distance && !zip) {
      return toast.error("Zipcode is required");
    }
    if (zip?.length !== 0 && (zip?.length > 5 || zip?.length < 5)) {
      return toast.error("Invalid ZIP code. ZIP codes must be 5 digits long");
    }

    if (searchValue?.trim()) {
      setSearchQuery(searchValue.trim());
    }

    if (zip || distance) {
      setZipLocationData({
        zipCode: zip ? zip : "",
        lat: zipLat ? zipLat : null,
        lng: zipLng ? zipLng : null,
        distance: distance ? distance : "",
      });
    }
    navigate("/productcategory");
    setSelectedCategory(null);
  };

  const handleRemoveSearchText = () => {
    setSearchValue("");
  };
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setMessagesOpen(false);
    }, 200); // slightly longer delay for smoother UX
  };

  const handleEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setMessagesOpen(true);
  };

  const getCategoriesOptions = async () => {
    try {
      const res = await fetchCategories();
      const result = res?.payload?.records?.map((val: any) => ({
        id: val?.id,
        label: val?.name,
      }));

      setCategoriesData(result || []);
    } catch {}
  };
  useEffect(() => {
    if (isLoggedIn()) {
      getAllNotifications();
    }
  }, [isLoggedIn(), messagesOpen]);

  useEffect(() => {
    getCategoriesOptions();
  }, []);
  useEffect(() => {
    setDistance(Number(zipLocationData?.distance));
    setZip(zipLocationData?.zipCode || "");
    setZipLat(zipLocationData?.lat);
    setZipLng(zipLocationData?.lng);
  }, [zipLocationData]);

  useEffect(() => {
    socket.on(`notification_${user?.id}`, (data) => {
      toast.success(data?.type || "New Notification", {
        description: data?.message?.replace(/<\/?[^>]+(>|$)/g, ""),
      });
      if (data?.chat_id) {
        const newMessage = {
          id: data?.id,
          chat_id: data?.chat_id,
          sender_id: data?.sender_id,
          user_id: data?.user_id,
          label: data?.type,
          text: data?.message,
          is_read: data?.is_read,
          date: formatDistanceToNow(data?.created_at || data?.updated_at, {
            addSuffix: true,
          }),
        };
        setMessages((prev: any) => [newMessage, ...(prev || [])]);
      } else {
        const newMessage = {
          id: data?.id,
          user_id: data?.user_id,
          sender_id: data?.sender_id,
          label: data?.type,
          text: data?.message,
          is_read: data?.is_read,
          date: formatDistanceToNow(data?.created_at || data?.updated_at, {
            addSuffix: true,
          }),
        };
        setMessages((prev: any) => [newMessage, ...(prev || [])]);
      }
    });
  }, [user?.id]);

  useEffect(() => {
    getCategories();
  }, [debouncedValue]);

  const handleOnClick = () => {
    navigate("/signin");
  };

  const listingClick = () => {
    setShowDropDown(false);
    navigate("/my-listing");
  };
  const handleViewProfile = () => {
    setShowDropDown(false);
    navigate(`/sellerDetail/${user?.id}`);
  };
  const savedProductClick = () => {
    setShowDropDown(false);
    navigate("/mysavedproducts");
  };
  const sellerAnalyticsClick = () => {
    setShowDropDown(false);
    navigate("/seller-analytics");
  };
  const transactionHistoryClick = () => {
    setShowDropDown(false);
    navigate("/transaction-history");
  };
  const handleLogout = () => {
    clearSearchStates();
    setZip("");
    setZipLat(null);
    setZipLng(null);
    setDistance("");
    setZipLocationData(null);
    localStorage.clear();
    setZipCode(null);
    logout();
    setShowDropDown(false);
    navigate("/");
  };

  const handleMapboxSelect = (data: {
    zip_code: string;
    lat: any;
    lng: any;
  }) => {
    setZip(data.zip_code);
    setZipLat(data.lat);
    setZipLng(data.lng);
    setShowZipDropdown(false);
  };

  const { isMobile, isTablet } = useBreakpoint();

  useEffect(() => {
    const unreadMessages = messages?.filter(
      (val: any) => val?.is_read == false,
    );
    setMessagesCount(unreadMessages?.length);
  }, [messages]);

  useEffect(() => {
    if (searchQuery) {
      setSearchValue(searchQuery);
    }

    if (zipLocationData?.zipCode) {
      setZip(zipLocationData.zipCode);
    }
    if (zipLocationData?.lat) {
      setZipLat(zipLocationData.lat);
    }
    if (zipLocationData?.lng) {
      setZipLng(zipLocationData.lng);
    }
    if (zipLocationData?.distance) {
      setDistance(zipLocationData.distance);
    }
  }, []);

  useEffect(() => {
    const handleGlobalEnter = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSearchClick();
      }
    };
    window.addEventListener("keydown", handleGlobalEnter);
    return () => {
      window.removeEventListener("keydown", handleGlobalEnter);
    };
  }, [handleSearchClick]);

  useEffect(() => {
    if (location.pathname === "/") {
      clearSearchStates();
      setZip("");
      setZipLat(null);
      setZipLng(null);
      setDistance("");
      setZipLocationData(null);
      setZipCode(null);
    }
  }, [location.pathname]);

  return (
    <div className="sticky top-0 left-0 right-0 z-[999] w-full bg-white shadow-lg transition-colors duration-300">
      {isLoggedIn() && user?.is_baned && (
        <div className="flex gap-3 py-1 w-full">
          <div className="bg-red-100 text-sm text-red-800 py-1 rounded mt-1 w-full text-center flex items-center justify-center">
            <div className="flex items-center gap-2">
              <IoWarning />
              <p className=" font-bold font-khula text-[18px] text-[#252525]">
                {" "}
              </p>
              <p>
                Your account has been suspended. Please contact support for
                assistance.
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="container">
        <header
          className={`flex lg:flex-row flex-col justify-between gap-2 items-center py-6 lg:px-0
          ${isMobile ? " pb-0" : isTablet ? " pb-2" : ""}`}
        >
          <div
            className={`flex items-center gap-3 w-full lg:w-auto justify-between lg:border-b-0 lg:pb-0 lg:mb-0`}
          >
            <div className="flex items-center gap-3 w-full lg:w-auto justify-between">
              <button
                onClick={() => setMenuOpen(true)}
                className="block lg:hidden text-black"
              >
                <IoMenu className="w=10 h-10" size={30} />
              </button>
              <Link to="/" className="flex items-center">
                <div className="block">
                  {" "}
                  <ReactSVG src={LoadOut} className="w-full" />
                </div>
              </Link>

              {!isLoggedIn() ? (
                <div className="flex gap-1.5 md:hidden whitespace-nowrap">
                  <div>
                    <CommonButton
                      label="Log In"
                      left_icon={LoginIcon}
                      onClick={handleOnClick}
                      buttonContainerStyle="w-full text-black !px-2 font-semibold justify-center  bg-[var(--color-bg-yellow)]"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-end gap-2 ">
                    <div
                      className="lg:hidden flex items-center justify-end gap-1 cursor-pointer"
                      onClick={toggleDropdown}
                      ref={buttonRef}
                    >
                      <img
                        src={getImage(user?.image, DummyUser)}
                        alt="user"
                        className="w-11 h-11 rounded-full"
                      />
                      <img
                        src={isMobile ? DownArrowWhite : DownArrow}
                        alt="arrow"
                        className="w-4 h-4 lg:block hidden"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="flex bg-[#F0EFEF] rounded-lg">
            <div className="lg:block hidden relative">
              <div className="flex gap-2 items-center">
                <div className="relative flex-1">
                  <div
                    onClick={() => setShowZipDropdown(!showZipDropdown)}
                    className="cursor-pointer  bg-[#F0EFEF] border-0 rounded-tl-10 rounded-bl-10 flex items-center justify-between px-4 w-fit"
                  >
                    <MapboxAddressInput
                      placeholder="Search By Zip"
                      onSelect={handleMapboxSelect}
                      zip={zip}
                      setZip={(value: string | number) => setZip(String(value))}
                      className="border-0 placeholder:text-sm placeholder:text-gray-500 !pl-0 text-gray-500 font-medium !w-30 border-r-3 border-gray-300 rounded-none"
                    />
                    <div
                      ref={dropdownRef}
                      className="flex items-center gap-1 py-4"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowDistanceDropdown(!showDistanceDropdown);
                      }}
                    >
                      <div className="relative">
                        <div className="flex items-center gap-1 rounded text-sm cursor-pointer bg-transparent ">
                          <IoMdArrowDropdown
                            size={20}
                            className={`transition-transform text-gray-400 ${
                              showDistanceDropdown ? "rotate-180" : ""
                            }`}
                          />

                          <span className="truncate text-gray-500 font-medium">
                            {distance ? `${distance} mi` : "Distance"}
                          </span>
                        </div>

                        {showDistanceDropdown && (
                          <div className="absolute mt-2 w-25 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                            {distanceOptions.map((d) => (
                              <div
                                key={d}
                                tabIndex={0}
                                className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDistance(d);
                                  setShowDistanceDropdown(false);
                                }}
                              >
                                {d} mi
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:block hidden border-l-3 border-gray-300 my-1.5"></div>
            <div className="hidden lg:block relative lg:w-[400px] xl:w-[500px] max-w-full mx-auto ">
              <Searchbar
                showSearchbar={true}
                value={searchValue}
                rightIcon={
                  <div onClick={handleSearchClick} className="cursor-pointer">
                    <ReactSVG src={SearchBlackIcon} />
                  </div>
                }
                placeholder="Search Listings"
                containerStyle="flex items-center !py-1.5 !w-full rounded-tr-10 rounded-br-10 bg-[#F0EFEF]"
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setShowSuggestions(false)}
                RemoveSearchText={handleRemoveSearchText}
              />

              {showSuggestions && (
                <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded shadow-lg max-h-60 overflow-y-auto z-10">
                  {filterProducts?.length > 0 ? (
                    filterProducts?.map((product: any) => (
                      <div
                        key={product.id}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onMouseDown={() => setSearchValue(product?.title)}
                      >
                        {product?.title}
                      </div>
                    ))
                  ) : (
                    <p className="px-4 py-2 text-gray-500">No products found</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:hidden w-full flex flex-col gap-1">
            <div>
              <div
                onClick={() => setShowZipDropdown(true)}
                className="cursor-pointer rounded-10 bg-[#F0EFEF] border-0 px-4 lg:py-2.5 py-1 flex items-center justify-between w-full"
              >
                <MapboxAddressInput
                  placeholder="Search By Zip"
                  onSelect={handleMapboxSelect}
                  zip={zip}
                  setZip={(value: string | number) => setZip(String(value))}
                  className="border-0 placeholder:text-sm !px-2 text-gray-600 border-r-3 rounded-none w-full"
                />
                <div className="flex items-center gap-1">
                  <div className="relative">
                    <div
                      ref={smalldropdownRef}
                      className="flex items-center gap-1 rounded text-sm cursor-pointer bg-transparent"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowDistanceSmallDropdown(true);
                      }}
                    >
                      <IoMdArrowDropdown
                        size={20}
                        className={`transition-transform text-gray-400 ${
                          showDistanceSmallDropdown ? "rotate-180" : ""
                        }`}
                      />

                      <span className="truncate text-gray-500 font-medium">
                        {distance ? `${distance} mi` : "Distance"}
                      </span>
                    </div>

                    {showDistanceSmallDropdown && (
                      <div
                        className="absolute mt-2 w-22 left-0 right-5 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {distanceOptions?.map((d) => (
                          <div
                            key={d}
                            tabIndex={0}
                            className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm"
                            onMouseDown={() => {
                              setDistance(d);
                              setShowDistanceSmallDropdown(false);
                            }}
                          >
                            {d} mi
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <Searchbar
              showSearchbar={true}
              value={searchValue}
              rightIcon={
                <div onClick={handleSearchClick} className="cursor-pointer">
                  <ReactSVG src={SearchBlackIcon} />
                </div>
              }
              placeholder="Search Listings"
              containerStyle="flex items-center !py-1 w-full rounded-10 bg-[#F0EFEF]"
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setShowSuggestions(false)}
            />

            {showSuggestions && (
              <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded shadow-lg max-h-60 overflow-y-auto z-10">
                {filterProducts?.length > 0 ? (
                  filterProducts?.map((product: any) => (
                    <div
                      key={product.id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onMouseDown={() => setSearchValue(product?.title)}
                    >
                      {product?.title}
                    </div>
                  ))
                ) : (
                  <p className="px-4 py-2 text-gray-500">No products found</p>
                )}
              </div>
            )}
          </div>
          <div className="md:flex lg:flex-row lg:justify-between flex flex-col md:gap-2 gap-2 items-center relative lg:w-auto shrink-0 w-full">
            {!isLoggedIn() ? (
              <div className="lg:hidden xl:flex items-center gap-2 hidden">
                <CommonButton
                  label="Log In"
                  left_icon={LoginIcon}
                  onClick={handleOnClick}
                  buttonContainerStyle="w-full text-black font-semibold justify-center"
                />
                <CommonButton
                  label="Sell"
                  onClick={() => setSellModal(true)}
                  left_icon={ShopIcon}
                  disabled={user?.is_baned == true ? true : false}
                  buttonContainerStyle="text-white bg-[var(--color-bg-blue)] font-bold"
                />
              </div>
            ) : (
              <>
                <div className="xl:block hidden xl:flex xl:gap-2">
                  <CommonButton
                    label="Sell"
                    onClick={() => navigate("/addPost")}
                    left_icon={ShopIcon}
                    disabled={user?.is_baned == true ? true : false}
                    buttonContainerStyle="text-white bg-[var(--color-bg-blue)] font-bold lg:flex hidden xl:py-3"
                  />
                  <div
                    onMouseEnter={handleEnter}
                    onMouseLeave={handleLeave}
                    className="relative xl:block hidden"
                  >
                    <PrimaryButton
                      btnText="Messages"
                      btnClass="text-[15px] border bg-[#FAFAFA] text-[var(--color-dark-grey)] border-black px-2.5 py-3"
                      showImg={true}
                      img={MessageBlack}
                      imgPosition="left"
                      onClick={() =>
                        handleNotificationRead(
                          messages[0]?.id,
                          messages[0]?.sender_id,
                          messages[0]?.is_read,
                        )
                      }
                    />
                    {messagesCount > 0 && (
                      <span className="absolute bg-[#FF0101] rounded-full -top-1.5 -right-1.5 text-white text-xs px-2 py-1">
                        {messagesCount}
                      </span>
                    )}
                    {messagesOpen && (
                      <>
                        <div
                          ref={dropdownRef}
                          className="absolute right-0 top-14 w-92 h-[60vh] z-50 bg-white rounded-2xl shadow-lg border border-gray-200 flex flex-col overflow-hidden"
                          onMouseEnter={handleEnter}
                          onMouseLeave={handleLeave}
                        >
                          <div className="flex justify-between items-center px-4 py-4 bg-white border-b border-gray-200 sticky top-0 z-10">
                            <p className="text-lg font-semibold text-gray-800">
                              Messages
                            </p>
                            {messages?.length > 0 && (
                              <button
                                className="text-md text-green-600 font-medium cursor-pointer"
                                onClick={handleMarkAll}
                              >
                                Mark All as Read
                              </button>
                            )}
                          </div>

                          {messages?.length > 0 ? (
                            <>
                              <div className="flex-1 overflow-y-auto">
                                {messages?.map((val: any) => {
                                  return (
                                    <>
                                      <div
                                        key={val.id}
                                        className="flex items-start gap-2 px-3 py-3 border-b border-gray-100 w-full cursor-pointer hover:bg-gray-50"
                                        onMouseDown={() =>
                                          handleNotificationRead(
                                            val?.id,
                                            val?.sender_id,
                                            val?.is_read,
                                          )
                                        }
                                      >
                                        <span className="flex-shrink-0 h-9 w-9 bg-gray-100 rounded-full flex items-center justify-center">
                                          <GoBell
                                            size={18}
                                            className="text-gray-600"
                                          />
                                        </span>

                                        <div className="flex-1 min-w-0">
                                          <span className="text-sm font-semibold text-black block truncate">
                                            {val?.label}
                                          </span>
                                          <div className="text-sm font-medium text-gray-600 break-words whitespace-normal">
                                            {val?.text}
                                          </div>
                                          <div className="flex items-center gap-2 mt-1">
                                            <p className="text-xs font-medium text-gray-500">
                                              {val?.date}
                                            </p>
                                            {val?.is_read === false && (
                                              <span className="h-2.5 w-2.5 bg-red-600 rounded-full"></span>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </>
                                  );
                                })}
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex flex-col justify-center items-center mt-20">
                                <img src={NotFound} alt="" />
                                <p className="text-lg text-center text-gray-800 font-medium">
                                  Notifications Not Found
                                </p>
                              </div>
                            </>
                          )}

                          {messages?.length > 0 && (
                            <div className="border-t border-gray-200 bg-white px-4 py-4 sticky bottom-0 z-10 flex justify-center">
                              <button
                                className="text-md flex items-center gap-2 cursor-pointer font-medium text-green-600"
                                onClick={() => {
                                  navigate("/all-notifications");
                                  setMessagesOpen(false);
                                }}
                              >
                                View All Notifications{" "}
                                <MdOutlineArrowForward size={20} />
                              </button>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <div className="lg:flex xl:hidden hidden gap-1">
                  <div className="relative group inline-block">
                    <CommonButton
                      onClick={() => navigate("/addPost")}
                      left_icon={ShopIcon}
                      buttonContainerStyle="bg-[var(--color-bg-blue)] font-bold !rounded-full !px-4 !py-4"
                    />
                    <span className="absolute left-1/2 -translate-x-1/2 -top-8 bg-black text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      Post your listing
                    </span>
                  </div>

                  <div
                    ref={buttonRef}
                    onClick={messageDropdown}
                    className="relative lg:block hidden"
                  >
                    <PrimaryButton
                      btnClass="text-[15px] border bg-[#FAFAFA] text-[var(--color-dark-grey)] border-black !w-12 h-12 !rounded-full flex justify-center items-center"
                      showImg={true}
                      img={MessageBlack}
                      imgClass={"w-6 -mr-1"}
                    />
                    {messagesCount > 0 && (
                      <span className="absolute bg-[#FF0101] rounded-full -top-1.5 -right-1.5 text-white text-xs px-2 py-1">
                        {messagesCount}
                      </span>
                    )}
                    {messagesOpen && (
                      <>
                        <div className="absolute right-0 top-14 w-92 h-[60vh] bg-white rounded-2xl shadow-lg border border-gray-200 flex flex-col overflow-hidden">
                          <div className="flex justify-between items-center px-4 py-4 bg-white border-b border-gray-200 sticky top-0 z-10">
                            <p className="text-lg font-semibold text-gray-800">
                              Messages
                            </p>
                            {messages?.length > 0 && (
                              <button
                                className="text-md text-green-600 font-medium cursor-pointer"
                                onMouseDown={handleMarkAll}
                              >
                                Mark All as Read
                              </button>
                            )}
                          </div>

                          {messages?.length > 0 ? (
                            <>
                              <div className="flex-1 overflow-y-auto">
                                {messages?.map((val: any) => (
                                  <div
                                    key={val.id}
                                    className="flex items-start gap-2 px-3 py-3 border-b border-gray-100 w-full cursor-pointer hover:bg-gray-50"
                                    onMouseDown={() =>
                                      handleNotificationRead(
                                        val?.id,
                                        val?.sender_id,
                                        val?.is_read,
                                      )
                                    }
                                  >
                                    <span className="flex-shrink-0 h-9 w-9 bg-gray-100 rounded-full flex items-center justify-center">
                                      <GoBell
                                        size={18}
                                        className="text-gray-600"
                                      />
                                    </span>

                                    <div className="flex-1 min-w-0">
                                      <span className="text-sm font-semibold text-black block truncate">
                                        {val?.label}
                                      </span>
                                      <div className="text-sm font-medium text-gray-600 break-words whitespace-normal">
                                        {val?.text}
                                      </div>
                                      <div className="flex items-center gap-2 mt-1">
                                        <p className="text-xs font-medium text-gray-500">
                                          {val?.date}
                                        </p>
                                        {val?.is_read === false && (
                                          <span className="h-2.5 w-2.5 bg-red-600 rounded-full"></span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex flex-col justify-center items-center mt-20">
                                <img src={NotFound} alt="" />
                                <p className="text-lg text-center text-gray-800 font-medium">
                                  Notifications Not Found
                                </p>
                              </div>
                            </>
                          )}

                          {messages?.length > 0 && (
                            <div className="border-t border-gray-200 bg-white px-4 py-4 sticky bottom-0 z-10 flex justify-center">
                              <button
                                className="text-md flex items-center gap-2 cursor-pointer font-medium text-green-600"
                                onMouseDown={() =>
                                  navigate("/all-notifications")
                                }
                              >
                                View All Notifications{" "}
                                <MdOutlineArrowForward size={20} />
                              </button>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <button
                  className="hidden lg:flex items-center md:justify-end gap-1 cursor-pointer"
                  onClick={toggleDropdown}
                >
                  <img
                    src={getImage(user?.image ? user?.image : "", DummyUser)}
                    alt=""
                    className="xl:w-13 xl:h-12 rounded-full lg:!w-12 lg:h-12 border border-gray-200"
                  />
                  <img
                    src={DownArrow}
                    alt="arrow"
                    className="w-4 h-4 xl:block lg:hidden"
                  />
                </button>

                {showDropDown && (
                  <div
                    ref={dropdownRef}
                    className="bg-white rounded-xl absolute right-5 lg:top-12 -top-35 mt-2 z-50 lg:w-60 xl:w-80 w-70 py-2 px-2"
                    style={{ boxShadow: "0px 4px 60px 0px #04060F14" }}
                  >
                    <div>
                      <div>
                        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 cursor-pointer">
                          <img
                            src={getImage(user?.image, DummyUser)}
                            alt="profile"
                            className="w-12 h-12 rounded-full object-cover"
                            onClick={() =>
                              navigate(`/sellerDetail/${user?.id}`)
                            }
                          />
                          <div>
                            <p className="font-semibold text-gray-800">
                              {user?.username ? user?.username : "-"}
                            </p>
                            <p
                              className="text-sm text-[#252525] cursor-pointer hover:underline"
                              onClick={() => {
                                navigate(`/my-profile/${user?.id}`);
                                setShowDropDown(false);
                              }}
                            >
                              Profile Settings
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col py-2">
                          <li
                            onClick={listingClick}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-gray-700 cursor-pointer"
                          >
                            <span>
                              <img src={CartBlack} alt="" />
                            </span>{" "}
                            My Listings
                          </li>
                          <li
                            onClick={handleViewProfile}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-gray-700 cursor-pointer"
                          >
                            <span>
                              <CgProfile size={24} />
                            </span>{" "}
                            View Profile
                          </li>
                          <li
                            onClick={savedProductClick}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-gray-700 cursor-pointer"
                          >
                            <span>
                              <img src={heart} alt="" />
                            </span>{" "}
                            Saved Listing
                          </li>
                          <li
                            onClick={sellerAnalyticsClick}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-gray-700 cursor-pointer"
                          >
                            <span>
                              <TbBrandGoogleAnalytics size={25} />
                              {/* <img src={heart} alt="" /> */}
                            </span>{" "}
                            Seller Analytics
                          </li>
                          <li
                            onClick={transactionHistoryClick}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-gray-700 cursor-pointer"
                          >
                            <span>
                              <img src={Transaction} alt="" />
                            </span>{" "}
                            Transactions & Payments
                          </li>
                          <li
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-gray-700 cursor-pointer"
                          >
                            <span>
                              <img src={Logout} alt="" />
                            </span>{" "}
                            Logout
                          </li>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </header>
      </div>

      <div
        className="hidden lg:flex justify-center py-4.5 whitespace-nowrap lg:w-full"
        style={{
          background: "linear-gradient(180deg, #3F3F41 0%, #1B1B1D 100%)",
        }}
      >
        <div className="flex overflow-x-auto scrollbar-none z-1 whitespace-nowrap px-4">
          {categoriesData?.length > 0 && (
            <div ref={buttonRef} onClick={categoryDropdown} className="w-full">
              <PrimaryButton
                btnText="View Categories"
                btnClass="text-[16px] text-white font-semibold focus:outline-none focus:ring-0"
                btnInnerClass="gap-x-2"
                showImg={true}
                img={DownArrowWhite}
                imgPosition="right"
              />

              {showCategories && (
                <div
                  ref={dropdownRef}
                  className="bg-white absolute h-60 overflow-y-scroll rounded-md mt-2 z-10 lg:w-50 xl:w-60 w-50 py-2 px-2"
                  style={{ boxShadow: "0px 4px 60px 0px #04060F14" }}
                >
                  <p
                    className="text-black hover:text-gray-700 transition cursor-pointer xl:px-3 xl:py-2 lg:px-1 lg:py-1 hover:bg-gray-100"
                    onClick={() => {
                      setSelectedCategory({
                        name: "All",
                        id: 0,
                      });
                      navigate("/productcategory");
                      categoryDropdown;
                    }}
                  >
                    All
                  </p>
                  {categoriesData?.map((category, index) => (
                    <>
                      <p
                        key={index}
                        onClick={() => {
                          (setSelectedCategory({
                            name: category?.label,
                            id: category?.id,
                          }),
                            navigate("/productcategory"));
                          categoryDropdown;
                          window.scrollTo(0, 0);
                        }}
                        className="text-black hover:text-gray-700 transition cursor-pointer xl:px-3 xl:py-2 lg:px-1 lg:py-1 hover:bg-gray-100"
                      >
                        {category.label}
                      </p>
                    </>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className="lg:ml-14 lg:pl-14 lg:border-l border-white flex gap-14">
            {categoriesData?.slice(0, 8).map((category, index) => (
              <p
                key={index}
                onClick={() => {
                  (setSelectedCategory({
                    name: category?.label,
                    id: category?.id,
                  }),
                    navigate("/productcategory"));
                  window.scrollTo(0, 0);
                }}
                className="text-white hover:text-gray-300 transition cursor-pointer"
              >
                {category.label}
              </p>
            ))}
          </div>
        </div>
      </div>
      <MobileSidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        showCategories={showCategories}
        setShowCategories={setShowCategories}
        messagesOpen={messagesOpen}
        setMessagesOpen={setMessagesOpen}
        buttonRef={buttonRef}
        headerMenu={categoriesData}
        categoriesData={categoriesData}
        messagesOption={messages || []}
        handleOnClick={handleOnClick}
        markAllRead={handleMarkAll}
        markSingleRead={(id: any, receiverId: any, is_read: any) =>
          handleNotificationRead(id, receiverId, is_read)
        }
        LoadOut={LoadOut}
        DownArrow={DownArrow}
        LoginIcon={LoginIcon}
        MessageBlack={MessageBlack}
      />
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
    </div>
  );
};

export default Header;
