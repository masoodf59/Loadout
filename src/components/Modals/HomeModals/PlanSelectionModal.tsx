import CommonButton from "@components/Buttons/CommonButton";
import ModalStructure from "@src/components/ModalStructure/ModalStructure";
import React from "react";

interface PlanSelectionModalProps {
  isVisible: boolean;
  onClose: () => void;
  onYes: () => void;
  onNo: () => void;
}

const PlanSelectionModal: React.FC<PlanSelectionModalProps> = ({
  isVisible,
  onClose,
  onYes,
  onNo,
}) => {
  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      // labelText="Choose a Plan"
      modalClassName=" w-full lg:max-w-lg md:max-w-lg sm:max-w-lg"
      showCrossIcon={false}
    >
      <p className="text-2xl font-semibold text-center mb-1">Choose a Plan</p>
      <div className="flex flex-col gap-6">
        <p className="text-center text-gray-700">
          You’re currently using the free version of Loadout. Upgrade to unlock
          more features, better pricing, and support the team building the
          platform.
        </p>
        <div className="flex gap-4 justify-center">
          <CommonButton
            label="View Plans"
            onClick={onYes}
            buttonContainerStyle="bg-[var(--color-bg-yellow)] text-black font-semibold px-6 py-2 rounded-lg"
          />
          <CommonButton
            label="Maybe Later"
            onClick={onNo}
            buttonContainerStyle="bg-gray-300 text-black font-semibold px-6 py-2 rounded-lg"
          />
        </div>
      </div>
    </ModalStructure>
  );
};

export default PlanSelectionModal;
