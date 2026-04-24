import CommonButton from "@components/Buttons/CommonButton";
import { PrimaryButton } from "@components/Buttons/PrimaryButton";
import {
  arrowright,
  Dots,
  DummyUser,
  Editicon,
  NotFound,
} from "@components/Global/Icon";
import FeedbackCommentModal from "@components/Modals/FeedbackCommentModal/FeedbackCommentModal";
import {
  deleteComment,
  fetchAllComments,
} from "@src/api/Services/CommentServices";
import ReusableDropdown from "@src/components/DropDown/ReusableDropdown";
import useUserStore from "@src/components/Store/UseAuthStore";
import { getImage } from "@src/utils/GetImageUrl";
import { formatDistanceToNow } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

type feedbacks = {
  id: number;
  name: string;
  image?: string;
  time?: string;
  comment?: string;
};

type FeedbackListProps = {
  sellerId?: string | number;
  feedbacks: feedbacks[];
  title: string;
  showCommonButton?: boolean;
};
const CommentSkeleton = () => (
  <div className="py-3 flex items-center gap-3 animate-pulse">
    <div className="w-10 h-10 rounded-full bg-gray-200" />
    <div className="flex-1 space-y-2">
      <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
      <div className="h-3 w-1/4 bg-gray-200 rounded"></div>
      <div className="h-3 w-full bg-gray-200 rounded"></div>
    </div>
  </div>
);

const Comments: React.FC<FeedbackListProps> = ({
  feedbacks,
  title,
  showCommonButton,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useUserStore();
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  const [commentsData, setCommentsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const [commentIndex, setCommentIndex] = useState<any>();
  const [commentId, setCommentId] = useState(0);
  const [prevData, setPrevData] = useState("");

  const FetchAllSellerComments = async () => {
    try {
      setLoading(true);
      const resp = await fetchAllComments("profile", id || "");
      if (resp?.success) {
        setCommentsData(resp.payload.records || []);
      } else {
        toast.error(resp?.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setShowDropdown(false);
    setShowCommentModal(true);
  };

  const handleDelete = async () => {
    setShowDropdown(false);
    const resp = await deleteComment(commentId);
    if (resp?.success) {
      FetchAllSellerComments();
      toast.success("Comment deleted successfully");
      setCommentId(0);
    } else {
      toast.error(resp?.message);
    }
  };

  const handleNavigateUserDetail = (uid: any) => {
    navigate(`/sellerDetail/${uid}`);
  };

  const MenuOptions = [
    { label: "Edit", onClick: handleEdit },
    { label: "Delete", onClick: handleDelete },
  ];

  useEffect(() => {
    FetchAllSellerComments();
  }, [showCommentModal]);

  return (
    <>
      <div className="flex md:flex-row flex-col justify-between lg:items-center mt-16 lg:mb-10 mb-5 px-5">
        <div className="lg:mb-0 mb-3">
          <p className="lg:text-[40px] md:text-3xl text-2xl font-bold text-gray-800">
            {title}
          </p>
          <p className="text-md mt-2">
            Public profile comments. No ratings here.
          </p>
        </div>
        {user?.id !== Number(id) && (
          <div className="flex flex-col lg:items-end">
            <CommonButton
              label="Make A Comment"
              onClick={() => {
                setShowCommentModal(true);
                setPrevData("");
              }}
              left_icon={Editicon}
              buttonContainerStyle="text-black items-center font-semibold justify-center border mb-2  
              "
            />
            <p className="text-md mt-2 italic">
              <span className="text-red-700">*</span> Repeated abuse will result
              in a ban.
            </p>
          </div>
        )}
      </div>

      <div className="p-7 bg-[#FAFAFA] rounded-16 ">
        <div className="flex lg:flex-row flex-col justify-between">
          <p className="text-sm text-gray-500 mb-4">
            {commentsData?.length} total comments in 12 months
          </p>
        </div>

        {loading ? (
          [...Array(4)].map((_, i) => <CommentSkeleton key={i} />)
        ) : commentsData.length === 0 ? (
          <div className="flex flex-col justify-center items-center my-10">
            <img src={NotFound} alt="" />
            <p className="text-lg text-center text-gray-800 font-medium">
              Comments Not Found
            </p>
          </div>
        ) : (
          commentsData
            .slice(0, visibleCount)
            .map((fb: any, index: number, arr) => (
              <div
                key={fb.id}
                className={`py-3 flex items-center gap-3 relative cursor-pointer ${
                  index !== arr.length - 1 ? "border-b border-[#D9D9D9]" : ""
                }`}
              >
                <img
                  src={getImage(fb?.author?.image, DummyUser)}
                  alt={fb.author?.username}
                  className="w-12 h-12 rounded-full object-cover"
                  onClick={() => handleNavigateUserDetail(fb?.author?.id)}
                />

                <div className="flex-1">
                  <div className="flex items-center justify-between cursor-pointer">
                    <p className="font-medium text-gray-800">
                      {fb?.author?.username}
                    </p>
                    {fb?.author?.id === Number(user?.id) && (
                      <div className="mb-5">
                        <PrimaryButton
                          btnText=""
                          btnClass=""
                          showImg={true}
                          onClick={() => {
                            setShowDropdown(!showDropdown);
                            setCommentIndex(index);
                            setCommentId(fb?.id);
                            setPrevData(fb.message);
                          }}
                          img={Dots}
                          imgPosition="right"
                        />
                        <AnimatePresence>
                          {showDropdown && commentIndex === index && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2, ease: "easeInOut" }}
                              className="absolute right-0 top-10 z-20 cursor-pointer shadow-md border border-neutral-300 rounded-md bg-[var(--color-bg-light-gray)] w-70"
                            >
                              <ReusableDropdown
                                items={MenuOptions}
                                showIcons={false}
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 italic">
                    {formatDistanceToNow(fb.created_at, { addSuffix: true })}
                  </p>
                  <p className="text-md text-gray-700 mt-1">{fb.message}</p>
                </div>
              </div>
            ))
        )}

        {commentsData.length > 0 && visibleCount < commentsData.length && (
          <div className="flex justify-end mt-3">
            <button
              onClick={() => setVisibleCount((prev) => prev + 4)}
              className="text-[#252525] hover:underline text-sm font-medium flex gap-2"
            >
              Load More <img src={arrowright} alt="" />
            </button>
          </div>
        )}

        <FeedbackCommentModal
          isVisible={showCommentModal}
          onClose={() => {
            setShowCommentModal(false);
            setCommentId(0);
          }}
          sellerId={id || ""}
          prevData={prevData}
          commentId={commentId}
        />
      </div>
    </>
  );
};

export default Comments;
