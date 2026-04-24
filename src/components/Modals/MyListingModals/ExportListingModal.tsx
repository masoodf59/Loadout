import React from "react";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import CommonButton from "@components/Buttons/CommonButton";
import { RiDownloadCloudFill } from "react-icons/ri";

interface ExportListingModalProps {
  isVisible: boolean;
  onClose: () => void;
  onExport: (format: string) => void;
  productCount: number;
}

const ExportListingModal: React.FC<ExportListingModalProps> = ({
  isVisible,
  onClose,
  onExport,
  productCount,
}) => {
  const exportOptions = [
    {
      format: "CSV",
      label: "CSV Format",
      description: "Comma-separated values file",
    },
  ];

  return (
    <>
      <ModalStructure
        isVisible={isVisible}
        onClose={onClose}
        modalClassName="lg:max-w-[630px] w-full !overflow-y-auto"
      >
        <h3 className="text-[30px]! font-khula font-bold mb-6">Export Listings</h3>
        
        <p className="text-dark-grey font-roboto text-[14px] font-normal mb-6">
          Download all your listings in your preferred format
        </p>

        <div className="bg-[#F5F5F5] p-4 rounded-lg mb-6">
          <p className="font-semibold">
            Total Listings: <span className="text-bg-golden">{productCount}</span>
          </p>
        </div>

        <h4 className="font-semibold mb-4">Selected Format:</h4>
        
        <div className="space-y-3 mb-8">
          {exportOptions.map((option) => (
            <div 
              key={option.format}
              className="flex items-center justify-between border border-gray-300 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div>
                <h5 className="font-medium">{option.label}</h5>
                <p className="text-sm text-gray-600">{option.description}</p>
              </div>
              <CommonButton
                label="Download"
                left_icon={<RiDownloadCloudFill  className="text-white"/>}
                onClick={() => onExport(option.format)}
                buttonContainerStyle="!w-fit !px-[20px] !py-[8px]  !text-[14px] text-white !font-roboto !font-semibold items-center justify-center bg-[var(--color-bg-blue)]"
              />
            </div>
          ))}
        </div>

        <div className="flex lg:flex-row flex-col justify-end gap-2">
          <CommonButton
            label="Cancel"
            onClick={onClose}
            buttonContainerStyle="!w-fit !px-[60px] border border-[#556B2F] text-sm font-medium text-[#252525] rounded-[6px]"
          />
        </div>
      </ModalStructure>
    </>
  );
};

export default ExportListingModal;