import { DummyUser, Send } from "@components/Global/Icon";
import Chatprofile from "./Chatprofile";
import { ReactSVG } from "react-svg";
import { PiChatsCircleBold } from "react-icons/pi";
import useUserStore from "@src/components/Store/UseAuthStore";
import { useState, useRef, useEffect } from "react";
import { getImage } from "@src/utils/GetImageUrl";
import { formatMessageTime } from "@src/components/FormattedDate";
import { ArrowLeft } from "lucide-react";
import { MdAttachFile } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { LuFileSpreadsheet } from "react-icons/lu";

const MessageBox = ({
  chat,
  text,
  setText,
  handleSubmit,
  userId,
  selectedMember,
  onBack,
  setFileMessage,
  fileMessage,
}: any) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useUserStore();
  const [expandedMessages, setExpandedMessages] = useState<
    Record<string, boolean>
  >({});
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const toggleMessage = (messageId: string) => {
    setExpandedMessages((prev) => ({
      ...prev,
      [messageId]: !prev[messageId],
    }));
  };
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [chat]);
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120,
      )}px`;
    }
  }, [text]);
  const doesContentExceedFiveLines = (content: string) => {
    const tempDiv = document.createElement("div");
    tempDiv.style.width = "300px";
    tempDiv.style.fontSize = "14px";
    tempDiv.style.lineHeight = "1.25";
    tempDiv.style.whiteSpace = "pre-wrap";
    tempDiv.style.wordBreak = "break-word";
    tempDiv.style.visibility = "hidden";
    tempDiv.style.position = "absolute";
    tempDiv.textContent = content;

    document.body.appendChild(tempDiv);
    const lineCount = Math.ceil(
      tempDiv.scrollHeight /
        (parseFloat(getComputedStyle(tempDiv).lineHeight) || 14),
    );
    document.body.removeChild(tempDiv);

    return lineCount > 5;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = Array.from(files);

    setFileMessage((prev: any) => [...prev, ...newFiles]);
  };

  const handleDownload = async (filePath: string, fileName: string) => {
    try {
      const fullUrl = getImage(filePath);

      const response = await fetch(fullUrl);
      if (!response.ok) throw new Error("Network response was not ok");

      const blob = await response.blob();

      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className="flex flex-col  bg-[var(--color-bg-light-brown)] rounded-16 p-1 lg:h-[80vh] md:h-[70vh] h-[80vh] relative overflow-hidden">
      {chat?.length >= 0 || !chat ? (
        <>
          <div className="lg:p-4 md:p-2 p-2 rounded-16 bg-white shadow-sm sticky  top-0 z-10">
            <button
              onClick={onBack}
              className="lg:hidden block text-sm font-medium ml-1 mb-2"
            >
              <ArrowLeft size={20} />
            </button>
            <Chatprofile
              name={selectedMember?.username || selectedMember?.name || ""}
              activePosts={
                selectedMember?.postsUsed || selectedMember?.activePosts
              }
              memberSince={
                selectedMember?.created_at || selectedMember?.memberSince
              }
              rating={selectedMember?.avg_rating || selectedMember?.rating}
              profileImg={selectedMember?.image || selectedMember?.profileImg}
              isPro={
                selectedMember?.green_subscriptions?.plan?.name === "Pro Seller"
                  ? true
                  : false
              }
              isVerified={selectedMember?.is_verified === true ? true : false}
              userId={selectedMember?.id || selectedMember?.userId}
            />
          </div>
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-hide"
          >
            {chat?.length > 0 ? (
              <>
                {chat?.map((m: any, i: number) => {
                  const formattedTime = formatMessageTime(m.sent_at);

                  const isExpanded = expandedMessages[m.id];
                  const exceedsFiveLines = doesContentExceedFiveLines(
                    m?.content,
                  );
                  const shouldTruncate = exceedsFiveLines && !isExpanded;
                  let displayContent = m?.content;
                  if (shouldTruncate) {
                    displayContent = m?.content?.substring(0, 200) + "...";
                  }
                  return (
                    <>
                      <div
                        key={i}
                        className={`flex flex-col ${
                          m.sender_id === user?.id ? "items-end" : "items-start"
                        } gap-1`}
                      >
                        <div
                          className={`flex items-start gap-2 ${
                            m.sender_id === user?.id
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          {m.sender_id !== user?.id && (
                            <img
                              src={getImage(m?.sender?.image, DummyUser)}
                              alt="user"
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          )}
                          {m?.attachments?.length > 0 && !m?.content ? (
                            <>
                              <div className="flex flex-col gap-1 items-end">
                                {m?.attachments?.map((val: any) => {
                                  if (val?.file_type?.startsWith("image")) {
                                    return (
                                      <>
                                        <img
                                          src={getImage(val?.file_url)}
                                          onClick={() =>
                                            handleDownload(
                                              val.file_url,
                                              val.file_name,
                                            )
                                          }
                                          style={{
                                            width: "140px",
                                            height: "130px",
                                            borderRadius: "5px",
                                            cursor: "pointer",
                                          }}
                                          alt=""
                                        />
                                      </>
                                    );
                                  } else {
                                    return (
                                      <p
                                        className="px-2 py-2 bg-white rounded-lg text-sm w-fit flex items-center gap-1 cursor-pointer"
                                        onClick={() =>
                                          handleDownload(
                                            val.file_url,
                                            val.file_name,
                                          )
                                        }
                                      >
                                        <LuFileSpreadsheet size={16} />{" "}
                                        {val?.file_name}
                                      </p>
                                    );
                                  }
                                })}
                              </div>
                            </>
                          ) : (
                            <div
                              className={`max-w-[500px] w-fit leading-5 px-4 py-2 rounded-12  text-sm ${
                                m?.sender_id === userId
                                  ? "bg-[#B1A27A]  text-white"
                                  : "bg-[#F0E7CF]   text-black"
                              }`}
                            >
                              <div className="whitespace-pre-wrap break-words">
                                {displayContent}
                              </div>
                              {exceedsFiveLines && (
                                <button
                                  onClick={() => toggleMessage(m.id)}
                                  className="text-xs font-semibold mt-1 underline cursor-pointer"
                                >
                                  {isExpanded ? "Show Less" : "Read More"}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                        <div
                          className={`flex gap-2 text-[11px] text-gray-500 ${
                            m.sender_id === user?.id
                              ? "justify-end  "
                              : "justify-start ml-12"
                          }`}
                        >
                          <span>{formattedTime}</span>
                        </div>
                      </div>
                    </>
                  );
                })}
              </>
            ) : (
              <>
                <div className="flex flex-col items-center justify-center h-[25vh] md:h-[40vh] lg:h-[45vh]">
                  <p className="text-lg font-medium text-gray-500">
                    No chat found
                  </p>
                </div>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col h-full justify-center items-center">
            <PiChatsCircleBold className="text-gray-400" size={70} />
            <p className="text-lg font-medium text-gray-400">No Conversation</p>
          </div>
        </>
      )}
      <div className="flex items-center gap-2 flex-wrap">
        {fileMessage?.length > 0 &&
          fileMessage?.map((file: any, index: number) => {
            console.log(fileMessage, "jdhjkghjkfgfkhgk");
            const previewUrl = URL.createObjectURL(file);
            return (
              <div
                key={index}
                className="flex items-center gap-3 bg-white px-4 py-2 border w-fit relative border-gray-200 rounded-lg mb-2"
              >
                {file?.type?.startsWith("image/") ? (
                  <img
                    src={previewUrl}
                    alt="preview"
                    className="w-20 h-20 object-fill rounded-md"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium">
                      <LuFileSpreadsheet size={18} />
                    </span>
                    <span className="truncate max-w-[200px]">{file?.name}</span>
                  </div>
                )}

                <button
                  className="text-xs text-red-500 ml-auto absolute right-0 top-0 cursor-pointer"
                  onClick={() => {
                    setFileMessage((prev: any) =>
                      prev.filter((_: any, i: number) => i !== index),
                    );
                  }}
                >
                  <RxCross2 size={18} />
                </button>
              </div>
            );
          })}
      </div>

      {selectedMember && (
        <div className="flex items-center border bg-white border-[#CFCFCF] rounded-xl px-2 sticky  bottom-0 z-10 focus:outline-none">
          <div>
            <MdAttachFile
              size={20}
              className="cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            />

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
              hidden
              onChange={handleFileChange}
            />
          </div>
          <input
            value={text}
            placeholder="Enter message..."
            className="flex-1 text-sm py-4 px-3 focus:outline-none resize-none overflow-hidden"
            onChange={(e) => {
              setText(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (text?.length > 0) {
                  handleSubmit();
                }
              }
            }}
          />
          <button
            className="cursor-pointer"
            disabled={text?.length > 0 || fileMessage ? false : true}
            onClick={handleSubmit}
          >
            <ReactSVG src={Send} />
          </button>
        </div>
      )}
    </div>
  );
};

export default MessageBox;
