import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { ReactSVG } from "react-svg";
import CommonButton from "@components/Buttons/CommonButton";
import { PrimaryButton } from "../Buttons/PrimaryButton";
import useUserStore from "../Store/UseAuthStore";
import { NotFound, ShopIcon } from "../Global/Icon";
import { useCategory } from "@src/hooks/UseCategory";
import { GoBell } from "react-icons/go";
import { MdOutlineArrowForward } from "react-icons/md";
import { useEffect, useState } from "react";

interface MobileSidebarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  showCategories: boolean;
  setShowCategories: (open: boolean) => void;
  messagesOpen: boolean;
  setMessagesOpen: (open: boolean) => void;
  buttonRef: React.RefObject<HTMLDivElement | null>;
  headerMenu: { id: string | number; label: string }[];
  categoriesData: any[];
  messagesOption: any[];
  handleOnClick: () => void;
  markAllRead: () => void;
  markSingleRead: (id: any, receiverId: any, is_read: any) => void;
  LoadOut: string;
  DownArrow: string;
  LoginIcon: string;
  MessageBlack: string;
}

const MobileSidebar = ({
  menuOpen,
  setMenuOpen,
  showCategories,
  setShowCategories,
  messagesOpen,
  setMessagesOpen,
  buttonRef,
  headerMenu,
  categoriesData,
  messagesOption,
  handleOnClick,
  markAllRead,
  markSingleRead,
  LoadOut,
  DownArrow,
  LoginIcon,
  MessageBlack,
}: MobileSidebarProps) => {
  const navigate = useNavigate();
  const { setSelectedCategory } = useCategory();
  const [messageCount, setMessageCount] = useState(0);
  const [categoriesList, setCategoriesList] = useState<any>([]);
  const { isLoggedIn } = useUserStore();

  const handleLogIn = () => {
    handleOnClick();
    setMenuOpen(false);
    navigate("/signin");
  };
  const handleNavigate = (item: any) => {
    (setSelectedCategory({ name: item?.label, id: item?.id }),
      navigate("/productcategory"));
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };
  const handleSellClick = () => {
    setMenuOpen(false);
    navigate("/addPost");
  };

  useEffect(() => {
    const unreadMessages = messagesOption?.filter(
      (val: any) => val?.is_read == false,
    );

    setMessageCount(unreadMessages?.length);
  }, [messagesOption]);

  useEffect(() => {
    const updateCategories = [{ label: "All", id: "" }, ...headerMenu];
    setCategoriesList(updateCategories);
  }, [headerMenu]);
  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 h-full w-full shadow-lg z-50 flex flex-col p-2 overflow-y-auto lg:hidden bg-white"
        >
          <button onClick={() => setMenuOpen(false)} className="self-end mb-2">
            <X size={28} />
          </button>

          <ReactSVG src={LoadOut} className="mb-6" />

          <div className="flex flex-col gap-1 mb-5">
            {!isLoggedIn() ? (
              <CommonButton
                label="Log In"
                left_icon={LoginIcon}
                onClick={handleLogIn}
                buttonContainerStyle="w-full text-black font-semibold justify-center"
              />
            ) : (
              <>
                <div ref={buttonRef} className="relative mb-2">
                  <PrimaryButton
                    btnText="Messages"
                    btnClass="text-[15px] border bg-[#FAFAFA] text-[var(--color-dark-grey)] border-black px-2.5 py-3"
                    onClick={() => setMessagesOpen(!messagesOpen)}
                    showImg={true}
                    img={MessageBlack}
                    imgPosition="left"
                  />
                  {messageCount > 0 && (
                    <span className="absolute bg-[#FF0101] rounded-full -top-1.5 -right-1.5 text-white text-xs px-2 py-1">
                      {messageCount}
                    </span>
                  )}
                  <AnimatePresence>
                    {messagesOpen && (
                      <>
                        <div className="absolute right-0 lg:bottom-0 lg:w-92 md:top-11 md:w-92 w-full left-0 lg:h-[60vh] h-[65vh] bg-white rounded-2xl shadow-lg border border-gray-200 flex flex-col overflow-hidden">
                          <div className="flex justify-between items-center px-4 py-4 bg-white border-b border-gray-200 sticky top-0 z-10">
                            <p className="text-lg font-semibold text-gray-800">
                              Messages
                            </p>
                            {messagesOption?.length > 0 && (
                              <button
                                className="text-md text-green-600 font-medium cursor-pointer"
                                onClick={markAllRead}
                              >
                                Mark All as Read
                              </button>
                            )}
                          </div>

                          {messagesOption?.length > 0 ? (
                            <>
                              <div className="flex-1 overflow-y-auto">
                                {messagesOption
                                  ?.slice(0, 10)
                                  ?.map((val: any) => (
                                    <div
                                      key={val.id}
                                      className="flex items-start gap-2 px-3 py-3 border-b border-gray-100 w-full cursor-pointer hover:bg-gray-50"
                                    >
                                      <span className="flex-shrink-0 h-9 w-9 bg-gray-100 rounded-full flex items-center justify-center">
                                        <GoBell
                                          size={18}
                                          className="text-gray-600"
                                        />
                                      </span>

                                      <div
                                        className="flex-1 min-w-0"
                                        onClick={() =>
                                          markSingleRead(
                                            val?.id,
                                            val?.sender_id,
                                            val?.is_read,
                                          )
                                        }
                                      >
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

                          {messagesOption?.length > 0 && (
                            <div className="border-t border-gray-200 bg-white px-4 py-4 sticky bottom-0 z-10 flex justify-center">
                              <button
                                className="text-md flex items-center gap-2 cursor-pointer font-medium text-green-600"
                                onClick={() => {
                                  navigate("/all-notifications");
                                  setMenuOpen(false);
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
                  </AnimatePresence>
                </div>
                <CommonButton
                  label="Sell"
                  onClick={handleSellClick}
                  left_icon={ShopIcon}
                  buttonContainerStyle="text-white bg-[var(--color-bg-blue)] font-bold py-3 !w-full"
                />
              </>
            )}
            <div className="h-[60vh] overflow-y-scroll flex flex-col gap-2 mt-5 pt-32 items-center justify-center">
              {categoriesList?.map((item: any, index: number) => (
                <p
                  key={index}
                  onClick={() => handleNavigate(item)}
                  className="text-black my-2 hover:text-gray-300 text-center text-lg transition cursor-pointer"
                >
                  {item?.label}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;
