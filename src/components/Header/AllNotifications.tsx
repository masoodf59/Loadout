import {
  AllNotificationRead,
  fetchNotifications,
  SingleReadNotification,
} from "@src/api/Services/NotificationSevices";
import { formatDistanceToNow } from "date-fns";
import React, { useCallback, useEffect, useState } from "react";
import useUserStore from "../Store/UseAuthStore";
import { NotFound } from "../Global/Icon";
import { toast } from "sonner";
import { GoBell } from "react-icons/go";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { StartChat } from "@src/api/Services/ChatServices";

export default function AllNotifications() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<any>([]);
  const { isLoggedIn } = useUserStore();

  const getAllNotifications = useCallback(async () => {
    const resp = await fetchNotifications();

    if (resp?.success === true) {
      const newResp = resp?.payload?.records?.map((val: any) => {
        return {
          id: val?.id,
          user_id: val?.user_id,
          chat_id: val?.chat_id,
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
  }, [isLoggedIn()]);

  const handleMarkAll = async () => {
    const messagesId = messages?.map((val: any) => val?.id);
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

  const handleNotificationRead = async (id: any) => {
    try {
      const resp = await SingleReadNotification(id);
      if (resp?.success == true) {
        getAllNotifications();
      } else {
        toast.error(resp?.message);
      }
    } catch (error) {
      throw error;
    }
  };

  const handleNavigateChat = async (userId: any) => {
    const payload = {
      receiver_id: userId,
    };
    const resp = await StartChat(payload);
    if (resp?.success == true) {
      navigate("/chat");
    } else {
      toast.error(resp?.message);
    }
  };

  useEffect(() => {
    if (isLoggedIn()) {
      getAllNotifications();
    }
  }, [isLoggedIn()]);
  return (
    <>
      <div className="lg:w-[70%] md:w-[80%] w-[90%] h-[70vh] overflow-y-scroll scrollbar-hide mx-auto mt-5 rounded-lg shadow-xl bg-white">
        <div className="flex justify-between items-center px-4 py-4 bg-white border-b border-gray-200 sticky top-0 z-10 rounded-t-lg">
          <div className="flex items-center gap-2">
            <IoArrowBack
              size={20}
              onClick={() => navigate(-1)}
              className=" cursor-pointer"
            />
            <p className="text-lg font-semibold text-gray-800">Messages</p>
          </div>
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
              {messages?.map((val: any) => (
                <div
                  key={val.id}
                  className="flex items-start gap-2 px-3 py-3 border-b border-gray-100 w-full cursor-pointer hover:bg-gray-50"
                >
                  <span className="flex-shrink-0 h-9 w-9 bg-gray-100 rounded-full flex items-center justify-center">
                    <GoBell size={18} className="text-gray-600" />
                  </span>

                  <div
                    className="flex-1 min-w-0"
                    onClick={() => {
                      val?.chat_id
                        ? handleNavigateChat(val?.sender_id)
                        : handleNotificationRead(val?.id);
                    }}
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
      </div>
    </>
  );
}
