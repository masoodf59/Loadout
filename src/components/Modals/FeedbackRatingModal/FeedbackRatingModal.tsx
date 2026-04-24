import CommonButton from "@components/Buttons/CommonButton";
import { Refreshwhite } from "@components/Global/Icon";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import { GiveRating } from "@src/api/Services/RatingServices";
import RatingStars from "@src/components/RatingStars/RatingStars";
import { useState } from "react";
import { toast } from "sonner";

interface ratingProps {
  isVisible: boolean;
  onClose: () => void;
  targetId: number | string;
}

const FeedbackRatingModal: React.FC<ratingProps> = ({
  isVisible,
  onClose,
  targetId,
}) => {
  const [score, setScore] = useState(0);

  const handleSubmit = async () => {
    if (score === 0) {
      toast.error("Please select a rating first");
      return;
    }
    try {
      const payload = {
        rating_type: "profile",
        target_id: targetId,
        score: score,
      };
      await GiveRating(payload);
      toast.success("Rating Submitted Successfully");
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
      <h3 className="!text-3xl">Feedback to Seller</h3>
      <p className="mb-3">Rate Seller</p>
      <RatingStars
        value={score}
        onChange={setScore}
        maxWidth={150}
        className="mb-5"
      />
      <CommonButton
        label="Submit Rating"
        left_icon={Refreshwhite}
        onClick={handleSubmit}
        buttonContainerStyle="text-white items-center font-bold justify-center border border-[#252525] !px-6 bg-[var(--color-bg-golden)] mb-4"
      />
      <p className="text-[#252525B2] text-[14px]">
        *Your rating will appear when seller confirm the transactions
      </p>
    </ModalStructure>
  );
};

export default FeedbackRatingModal;
