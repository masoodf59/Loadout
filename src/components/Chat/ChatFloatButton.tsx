import { BsFillChatDotsFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useChatStore } from "../Store/UseChatStore";
import useUserStore from "../Store/UseAuthStore";

const ChatFloatingButton = () => {
  const navigate = useNavigate();
  const { messages } = useChatStore();
  const { isLoggedIn } = useUserStore();

  const handleNavigate = () => {
    navigate("/chat");
  };
  const uniqueSum = messages.reduce(
    (acc, curr) => {
      if (!acc.senderIds.has(curr.sender_id)) {
        acc.total += curr.count;
        acc.senderIds.add(curr.sender_id);
      }
      return acc;
    },
    { total: 0, senderIds: new Set() }
  ).total;
  return (
    <>
      {isLoggedIn() && (
        <button
          onClick={handleNavigate}
          className="fixed bottom-15 right-6 bg-[#8f815d] cursor-pointer text-white p-4 z-20 rounded-full shadow-lg hover:bg-[#9a8a64] transition-all duration-300"
        >
          {messages?.length > 0 && (
            <span className="absolute -top-1 right-1 bg-red-600 text-white text-xs font-semibold h-5 w-5 flex items-center justify-center rounded-full">
              {uniqueSum}
            </span>
          )}

          <BsFillChatDotsFill size={24} />
        </button>
      )}
    </>
  );
};

export default ChatFloatingButton;
