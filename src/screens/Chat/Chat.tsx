import { useCallback, useEffect, useState } from "react";
import Sidebar from "./Components/Sidebar";
import MessageBox from "./Components/MessageBox";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  GetAllChatMembers,
  GetSingleMemberChat,
  ReadChatMessages,
  SendMessageText,
  StartChat,
} from "@src/api/Services/ChatServices";
import { toast } from "sonner";
import useUserStore from "@src/components/Store/UseAuthStore";
import { socket } from "@src/Socket";
import { useChatStore } from "@src/components/Store/UseChatStore";
import { format } from "date-fns";
import { Danger } from "@src/components/Global/Icon";
import { motion } from "framer-motion";

const SkeletonBlock = ({ className }: { className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0.3 }}
      animate={{ opacity: 1 }}
      transition={{
        repeat: Infinity,
        duration: 1,
        ease: "easeInOut",
        repeatType: "reverse",
      }}
      className={`bg-gray-200 rounded-md ${className}`}
    />
  );
};

const SidebarSkeleton = () => {
  return (
    <div className="space-y-4">
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 p-3 rounded-lg bg-gray-100"
        >
          <SkeletonBlock className="w-10 h-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <SkeletonBlock className="w-24 h-3" />
            <SkeletonBlock className="w-16 h-3" />
          </div>
        </div>
      ))}
    </div>
  );
};

const MessageBoxSkeleton = () => {
  return (
    <div className="p-4 bg-gray-100 rounded-lg h-full flex flex-col justify-between">
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`flex ${i % 2 ? "justify-end" : "justify-start"}`}
          >
            <SkeletonBlock className="w-40 h-6 rounded-lg" />
          </div>
        ))}
      </div>

      <div className="mt-4">
        <SkeletonBlock className="w-full h-12 rounded-md" />
      </div>
    </div>
  );
};

const Chat = () => {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const location = useLocation();
  const { clearMessages, initializeSocketListeners } = useChatStore();
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  const [allMembers, setAllMembers] = useState([]);
  const [conversation, setConveration] = useState<any>([]);
  const [targetMemeber, setTargetMember] = useState<any>(null);
  const [text, setText] = useState("");
  const [loadingMembers, setLoadingMembers] = useState(true);
  const [loadingChat, setLoadingChat] = useState(true);
  const [fileMessage, setFileMessage] = useState([]);

  const FetchAllChatMembers = useCallback(async () => {
    const resp = await GetAllChatMembers();
    if (resp?.success === true) {
      const newResp = resp?.payload?.map((val: any) => val?.participants);
      const mergedArray = newResp?.flat();
      const updatedData = mergedArray?.map((val: any) => ({
        id: val?.conversation_id,
        name: val?.user?.username,
        avatar: val?.user?.image,
        memberId: val?.user?.id,
        time: val?.user?.last_login
          ? format(new Date(val?.user?.last_login || ""), "hh:mm a")
          : "",
      }));

      setAllMembers(updatedData);
      setLoadingMembers(false);

      const receiverId = location.state?.receiverId;
      if (receiverId) {
        const chatToSelect = updatedData.find(
          (member: any) => member.memberId === receiverId,
        );
        if (chatToSelect) {
          handleSelectMember(chatToSelect);
        } else {
          createNewChat(receiverId);
        }
      } else {
        setLoadingChat(false);
      }
    } else {
      setLoadingMembers(false);
    }
  }, []);

  const FetchMemberChat = useCallback(async () => {
    try {
      if (!selectedChat?.id) {
        setLoadingChat(false);
        return;
      }
      const resp = await GetSingleMemberChat(selectedChat.id);
      if (resp?.success) {
        setConveration(resp?.payload?.messages);
        const other = resp?.payload?.participants?.find(
          (p: any) => p.user.id !== user?.id,
        );
        setTargetMember(other?.user);

        clearMessages();
        initializeSocketListeners();
      }
    } catch (error: any) {
      const errorMessage = error?.message
        ? error?.message
        : error?.response?.data?.message;
      toast.error(errorMessage);
    } finally {
      setLoadingChat(false);
    }
  }, [selectedChat, location]);

  const createNewChat = useCallback(
    async (receiverId: any) => {
      try {
        const resp = await StartChat({ receiver_id: receiverId });
        if (resp?.success) {
          FetchMemberChat();
        }
      } catch {
        toast.error("Failed to start chat");
      }
    },
    [location],
  );

  const handleReadMessages = async (chatId: any) => {
    await ReadChatMessages({ conversation_id: chatId });
    clearMessages();
    initializeSocketListeners();
  };

  const handleSelectMember = (data: any) => {
    if (!data) return;
    socket.emit("join_room", { conversation_id: data.id });
    setSelectedChat(data);
    handleReadMessages(data.id);
    if (window.innerWidth < 1024) {
      setShowChatOnMobile(true);
    }
  };

  const handleSubmitMessage = async () => {
    const formData = new FormData();
    formData.append("conversation_id", selectedChat?.id);
    formData.append("message", text);
    if (fileMessage?.length > 0) {
      fileMessage?.forEach((val: any) => {
        formData.append("attachments", val);
      });
    }
    const resp = await SendMessageText(formData);

    if (resp?.success) {
      setText("");
      setFileMessage([]);
      FetchMemberChat();
    } else {
      toast.error(resp?.message);
    }
  };

  const handleBack = () => {
    setShowChatOnMobile(false);
    setSelectedChat(null);
    setConveration([]);
  };
  useEffect(() => {
    socket.on("message", (data) => {
      if (data) {
        socket.emit("live_read", {
          conversation_id: data.conversation_id,
          message_id: data.id,
          receiver_id: data.sender_id,
        });

        setConveration((prev: any) => [
          ...prev,
          { ...data, isSeenByOther: true },
        ]);
      }
    });
  }, []);

  useEffect(() => {
    FetchAllChatMembers();
  }, []);

  useEffect(() => {
    if (selectedChat?.id) FetchMemberChat();
  }, [selectedChat, location]);

  return (
    <div className="2xl:max-w-[70%] 2xl:mx-auto w-[98%] mx-auto lg:pt-16 lg:pb-20 pt-10 pb-10 px-5">
      <nav className="px-6 text-sm text-gray-500 mb-8">
        <Link to="/">Home</Link> &gt;{" "}
        <span className="font-semibold text-black">Message Center</span>
      </nav>

      <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 mb-5">
        <div className={`${showChatOnMobile ? "hidden" : "block"} lg:block`}>
          {loadingMembers ? (
            <SidebarSkeleton />
          ) : (
            <Sidebar
              members={allMembers}
              onSelect={(chat: any) => handleSelectMember(chat)}
              activeId={selectedChat?.id}
            />
          )}
        </div>
        <div
          className={`lg:col-span-2 ${
            showChatOnMobile ? "block" : "hidden"
          } lg:block`}
        >
          {loadingChat ? (
            <MessageBoxSkeleton />
          ) : (
            <MessageBox
              chat={conversation}
              text={text}
              setText={setText}
              handleSubmit={handleSubmitMessage}
              userId={user?.id}
              selectedMember={targetMemeber}
              onBack={handleBack}
              fileMessage={fileMessage}
              setFileMessage={setFileMessage}
            />
          )}
        </div>
      </div>
      <div className="bg-[#FFE9E9] p-5 rounded-16">
        <p className="flex flex-wrap items-start gap-1 mb-2.5">
          <img src={Danger} alt="" />
          <strong>Attention: </strong>{" "}
          <p>
            {" "}
            By using this chat you agree to our{" "}
            <strong
              className="cursor-pointer underline"
              onClick={() => navigate("/termsofuse")}
            >
              Terms of Service
            </strong>{" "}
            and Community{" "}
            <strong
              className="cursor-pointer underline"
              onClick={() => navigate("/communityguidelines")}
            >
              Guidelines.
            </strong>{" "}
          </p>
          <p>
            Loadout does not approve or facilitate user transactions. Sharing
            personal or payment information is done at your own risk. <br />
            <a
              href="https://loadoutp2p.com/singleblogpage/3"
              target="__blank"
              className="font-medium underline"
            >
              See our Scam Detection Guide
            </a>{" "}
          </p>
        </p>
      </div>
    </div>
  );
};

export default Chat;
