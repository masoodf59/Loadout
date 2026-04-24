import CommonButton from "@components/Buttons/CommonButton";
import { Refreshwhite } from "@components/Global/Icon";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import { GiveRating } from "@src/api/Services/RatingServices";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import RatingStars from "@src/components/RatingStars/RatingStars";
import { useState } from "react";
import { toast } from "sonner";

interface ratingProps {
  isVisible: boolean;
  onClose: () => void;
  targetId: number | string;
  userData?: any;
}

const ProductFeedbackRatingModal: React.FC<ratingProps> = ({
  isVisible,
  onClose,
  targetId,
  userData,
}) => {
  const [score, setScore] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (score === 0) {
      toast.error("Please select a rating first");
      return;
    }
    try {
      const payload = {
        rating_type: userData?.role === "buyer" ? "product" : "profile",
        review: comment,
        target_id:
          userData?.role === "seller" ? userData?.showUser?.id : targetId,
        score: score,
      };
      await GiveRating(payload);
      toast.success("Feedback Submitted Successfully");
      setScore(0);
      onClose();
    } catch (error) {
      throw error;
    }
  };
  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="lg:max-w-[495px] w-full !overflow-y-auto"
    >
      <h3 className="!text-3xl">Feedback to {userData?.showUser?.username}</h3>
      {userData?.role === "buyer" && <p className="mb-3">Rate Product</p>}
      <RatingStars
        value={score}
        onChange={setScore}
        maxWidth={150}
        className="mb-5"
      />
      <div>
        <PrimaryInput
          type="textarea"
          label="Enter comment"
          placeholder="Comment..."
          onChange={(e) => setComment(e.target.value)}
        />
      </div>
      <CommonButton
        label="Submit Rating"
        left_icon={Refreshwhite}
        onClick={handleSubmit}
        buttonContainerStyle="text-white items-center font-bold justify-center border border-[#252525] !px-6 bg-[var(--color-bg-golden)] mb-4"
      />
    </ModalStructure>
  );
};

export default ProductFeedbackRatingModal;
