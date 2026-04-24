import { useEffect, useState } from "react";
import { PiUsersThreeBold } from "react-icons/pi";
import { useChatStore } from "@src/components/Store/UseChatStore";
import { getImage } from "@src/utils/GetImageUrl";
import { LuSearch } from "react-icons/lu";
import { FiAlertCircle } from "react-icons/fi";
import {
  GetFeedbackQueues,
  UpdateFeedbackQueues,
} from "@src/api/Services/ChatServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import Searchbar from "@components/Searchbar/Searchbar";
import { DummyUser } from "@components/Global/Icon";
import { toast } from "sonner";
import ProductFeedbackRatingModal from "@src/components/Modals/ProductFeedbackRatingModal/ProductFeedback";
import { RiFeedbackLine } from "react-icons/ri";
import { GoStarFill } from "react-icons/go";

type Message = {
  id: number;
  name: string;
  avatar?: string;
  time?: string;
  lastMessage?: string;
  unread?: boolean;
  memberId?: number | string;
  role?: string;
};

type Props = {
  members: Message[];
  onSelect: (chat: Message) => void;
  activeId: number;
};

const mainTabs = ["All", "Seller/Buyer", "Feedback Que"];
const subTabs = ["All", "Read", "Unread"];

const Sidebar: React.FC<Props> = ({ members, onSelect, activeId }) => {
  const { messages } = useChatStore();
  const [activeSub, setActiveSub] = useState("All");
  const [activeMain, setActiveMain] = useState("All");
  const [search, setSearch] = useState("");
  const [ratingModal, setRatingModal] = useState(false);
  const { user } = useUserStore();
  const [filterData, setFilterData] = useState([]);
  const [targetProduct, setTargetProduct] = useState("");
  const [pendingCount, setPendingCount] = useState(0);
  const [userData, setUserData] = useState(null);
  const [memberData, setMemberData] = useState(null);

  const FetchFeedbackQueues = async () => {
    try {
      const resp = await GetFeedbackQueues();
      if (resp?.success) {
        const list = resp.payload?.records;
        const finalData = list
          .map((item: any) => {
            if (user?.id === item.seller_id) {
              return {
                requestId: item.id,
                role: "seller",
                showUser: item.buyer,
                product: item.product,
                comment: item?.review?.review,
                rating: item?.review?.score,
                status: item.status,
              };
            } else if (user?.id === item.buyer_id) {
              return {
                requestId: item.id,
                role: "buyer",
                showUser: item.seller,
                product: item.product,
                status: item.status,
              };
            }
            return null;
          })
          .filter(Boolean);

        const PendingFeedbackCount = finalData?.filter(
          (val: any) => val?.status === "pending",
        );

        setPendingCount(PendingFeedbackCount?.length);
        setFilterData(finalData as any);
      }
    } catch (error) {
      console.error(error);
    }
  };
  const filterByMainTab = (list: any[]) => {
    if (activeMain === "All") return list;

    if (activeMain === "Seller/Buyer") {
      return list;
    }

    if (activeMain === "Admin") {
      return list.filter((m) => m.role === "admin");
    }

    return list;
  };
  const filterBySubTab = (list: any[]) => {
    return list.filter((m) => {
      const messageObj = messages?.find(
        (msg: any) => msg.sender_id == m.memberId,
      );

      if (activeSub === "All") return true;
      if (activeSub === "Read") return !messageObj || messageObj.count === 0;
      if (activeSub === "Unread") return messageObj && messageObj.count > 0;

      return true;
    });
  };
  const applySearch = (list: any[]) => {
    return list.filter((m) =>
      m?.name?.toLowerCase()?.includes(search.toLowerCase()),
    );
  };
  const mainFiltered = filterByMainTab(members);
  const statusFiltered = filterBySubTab(mainFiltered);
  const filteredMembers = applySearch(statusFiltered);

  const filterFeedbacks = filterData?.filter((val: any) =>
    val?.showUser?.username?.toLowerCase()?.includes(search?.toLowerCase()),
  );

  const UpdateRequestStatus = async (
    id: any,
    status: string,
    productId?: any,
  ) => {
    try {
      const payload = { status };
      const resp = await UpdateFeedbackQueues(id, payload);
      if (resp?.success) {
        toast.success(resp?.message);
        if (status === "accepted") {
          setTargetProduct(productId);
          setRatingModal(true);
        }
        FetchFeedbackQueues();
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    FetchFeedbackQueues();
  }, []);

  return (
    <div className="w-full lg:h-[80vh] md:h-[70vh] h-[70vh] bg-white rounded-16 border z-0 border-[#00000033] p-4 space-y-4">
      <div className="flex items-center border-b-2 overflow-x-auto whitespace-nowrap gap-7 scrollbar-none border-gray-300">
        {mainTabs.map((val) => (
          <p
            key={val}
            onClick={() => setActiveMain(val)}
            className={`cursor-pointer text-gray-500 pb-2 ${
              val === activeMain
                ? "border-b-2 border-black font-bold text-gray-900"
                : ""
            }`}
          >
            {val === "Admin" ? (
              <span className="bg-blue-600 px-2 rounded-md text-white flex items-center gap-1">
                <FiAlertCircle size={17} /> Admin
              </span>
            ) : val === "Feedback Queue" ? (
              <>
                <p className="flex gap-1">
                  {"Feedback Queue"}
                  {pendingCount > 0 && (
                    <span className="w-5 h-5 text-xs bg-red-500  rounded-full flex items-center justify-center text-white">
                      {pendingCount}
                    </span>
                  )}
                </p>
              </>
            ) : (
              val
            )}
          </p>
        ))}
      </div>

      {activeMain === "Feedback Queue" ? (
        <>
          <div className="h-[50vh] overflow-y-scroll scrollbar-none">
            <Searchbar
              showSearchbar={true}
              rightIcon={<LuSearch size={20} />}
              placeholder="Search"
              containerStyle="flex items-center w-full !rounded-2xl bg-[#F6F6F6] !py-3 !px-2 mb-5"
              onChange={(e) => setSearch(e.target.value)}
            />
            {filterFeedbacks?.length > 0 ? (
              <>
                {filterFeedbacks?.map((item: any) => (
                  <>
                    <div className="border-b border-gray-200 pb-3 mb-3">
                      <div
                        key={item.requestId}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-1">
                          <img
                            src={getImage("", DummyUser)}
                            alt=""
                            className="w-7 h-7 rounded-full"
                          />
                          <div className="flex items-center gap-2">
                            <p className="text-md font-semibold">
                              {item?.showUser?.username}
                            </p>
                            <p className="text-sm text-gray-600">
                              ({item?.product?.title})
                            </p>
                          </div>
                        </div>

                        {item?.status === "pending" && (
                          <div className="flex items-center gap-1">
                            <button
                              className="px-2 bg-green-600 text-white rounded-md cursor-pointer"
                              onClick={() => {
                                UpdateRequestStatus(
                                  item?.requestId,
                                  "accepted",
                                  item?.product?.id,
                                );
                                setUserData(item);
                              }}
                            >
                              Accept
                            </button>
                            <button
                              className="px-2 bg-red-600 text-white rounded-md cursor-pointer"
                              onClick={() =>
                                UpdateRequestStatus(item?.requestId, "rejected")
                              }
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="whitespace-wrap flex  items-start gap-1 justify-between mt-2">
                        <p className="text-sm text-gray-800">{item?.comment}</p>
                        {item?.rating > 0 && (
                          <p className="flex items-center gap-1">
                            <GoStarFill className="text-[#fdc700]" />(
                            {item?.rating})
                          </p>
                        )}
                      </div>
                    </div>
                  </>
                ))}
              </>
            ) : (
              <div className="flex flex-col gap-1 justify-center items-center h-[50vh]">
                <RiFeedbackLine size={40} className="text-gray-400" />
                <p className="text-xl text-gray-400 font-bold">No Feedback</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="flex gap-2 overflow-x-scroll scrollbar-none">
            {subTabs.map((tab) => (
              <button
                key={tab}
                className={`px-6 py-1 rounded-full text-sm cursor-pointer ${
                  activeSub === tab
                    ? "bg-[#E8DDC1] text-[#574E35]"
                    : "bg-white text-[#252525] border border-gray-600"
                }`}
                onClick={() => setActiveSub(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <Searchbar
            showSearchbar={true}
            rightIcon={<LuSearch size={20} />}
            placeholder="Search"
            containerStyle="flex items-center w-full !rounded-2xl bg-[#F6F6F6] !py-3 !px-2"
            onChange={(e) => setSearch(e.target.value)}
          />
          {filteredMembers.length > 0 ? (
            <div className="divide-y divide-gray-200 overflow-y-scroll lg:h-[50vh] md:h-[40vh] h-[35vh] scrollbar-none">
              {filteredMembers?.map((m, index) => {
                const singleMemberMessages = messages?.filter(
                  (msg: any) => msg?.sender_id == m?.memberId,
                );

                return (
                  <div
                    key={index}
                    onClick={() => {
                      onSelect(m);
                      setMemberData(m);
                    }}
                    className={`flex items-center gap-3 py-3 cursor-pointer ${activeId === m?.id ? "bg-gray-50 px-2 rounded-lg border border-gray-200" : ""}  `}
                  >
                    <img
                      src={getImage(m.avatar, DummyUser)}
                      alt={m.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <div className="flex-1 min-w-0 relative">
                      <div className="flex justify-between">
                        <p className="font-medium text-sm truncate">{m.name}</p>
                        <span className="text-xs text-gray-400">{m.time}</span>
                      </div>

                      <p className="text-sm text-gray-600 truncate">
                        {m.lastMessage}
                      </p>

                      {singleMemberMessages?.length > 0 && (
                        <span className="absolute -top-1 right-1 bg-red-600 text-white text-xs font-semibold h-5 w-5 flex items-center justify-center rounded-full">
                          {singleMemberMessages[0]?.count}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center h-[45vh]">
              <PiUsersThreeBold className="text-gray-400" size={50} />
              <p className="text-lg text-gray-400 font-medium">No Chat Users</p>
            </div>
          )}
        </>
      )}

      <ProductFeedbackRatingModal
        isVisible={ratingModal}
        onClose={() => setRatingModal(false)}
        targetId={targetProduct}
        userData={userData}
      />
    </div>
  );
};

export default Sidebar;
