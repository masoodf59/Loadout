import CommonButton from "@components/Buttons/CommonButton";
import { Refresh, Refreshwhite } from "@components/Global/Icon";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import {
  AddProfileComment,
  UpdateProfileComment,
} from "@src/api/Services/CommentServices";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type UserData = {
  comment: string;
};

interface CommentProps {
  isVisible: boolean;
  onClose: () => void;
  sellerId: number | string;
  prevData?: string;
  commentId?: number;
}

const FeedbackCommentModal: React.FC<CommentProps> = ({
  isVisible,
  onClose,
  sellerId,
  prevData,
  commentId,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserData>();

  const onSubmit = async (data: UserData) => {
    try {
      const payload = {
        target_type: "profile",
        target_id: sellerId,
        message: data?.comment,
      };
      const payloadUpdated = {
        message: data?.comment,
      };
      const resp = !commentId
        ? await AddProfileComment(payload)
        : await UpdateProfileComment(commentId, payloadUpdated);
      if (resp?.success == true) {
        toast.success(
          commentId
            ? "Comment updated successfully"
            : "Comment added successfully",
        );
        onClose();
        reset();
      }
    } catch (error: any) {
      console.log(error, "fjdkjglkfjdlkgjlfdk");
      const errorMessage = error?.response?.data?.message || error?.message;
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (prevData) {
      setValue("comment", prevData);
    }
  }, [prevData]);
  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="lg:max-w-xl w-full !overflow-y-auto"
    >
      <h3 className="!text-3xl mb-2">
        {commentId ? "Edit a Comment" : "Make a Comment"}
      </h3>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <textarea
          id=""
          placeholder="Enter your comment here..."
          {...register("comment", { required: "Comment is required" })}
          className="w-full border p-2  rounded border-[#2525251A] resize-none bg-[#FAFAFA]"
        />
        {errors.comment && (
          <p className="text-red-500 text-sm mb-3">{errors.comment.message}</p>
        )}

        <CommonButton
          label="Post"
          type="submit"
          left_icon={Refreshwhite}
          disabled={isSubmitting}
          buttonContainerStyle="text-white items-center font-bold justify-center border border-[#252525] !px-6 bg-[var(--color-bg-golden)] my-4"
        />
      </form>
    </ModalStructure>
  );
};

export default FeedbackCommentModal;
