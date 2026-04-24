import CommonButton from "@components/Buttons/CommonButton";
import {
  BoxTick,
  DownArrow,
  PostFallBackImg,
  Tag,
} from "@components/Global/Icon";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import { GetMessagedUsers } from "@src/api/Services/ProductServices";
import { getImage } from "@src/utils/GetImageUrl";
import { useEffect, useState } from "react";
import { ReactSVG } from "react-svg";
import { toast } from "sonner";

interface MarkAsSoldProps {
  isVisible: boolean;
  onClose: () => void;
  onSoldClick: () => void;
  productId?: number;
  soldItemData?: any;
  setSelectUser?: (value: any) => void;
  setFeedback?: (value: string) => void;
}

const MarkAsSoldModal: React.FC<MarkAsSoldProps> = ({
  isVisible,
  onClose,
  onSoldClick,
  soldItemData,
  setSelectUser,
}) => {
  const [selected, setSelected] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState([]);

  const FetchAllSellers = async () => {
    try {
      const resp = await GetMessagedUsers(Number(soldItemData?.id));
      if (resp?.success) {
        const newResp = resp?.payload?.map((val: any) => {
          return {
            label: val?.user?.username,
            id: val?.user?.id,
          };
        });
        setUsers(newResp);
      }
    } catch (error) {
      toast.error("An error occurred while loading sellers.");
    }
  };

  const handleSelectBuyer = (value: any) => {
    setSelectUser(value || null);
    setSelected(value);
    setOpen(false);
  };

  useEffect(() => {
    if (soldItemData) {
      FetchAllSellers();
    }
  }, [isVisible, soldItemData]);
  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="lg:max-w-[540px] w-full !overflow-y-auto"
    >
      <h3 className="!text-2xl font-bold mb-4">Mark As Sold</h3>
      <p className="text-[#252525B2] mb-5">
        Listing will be removed from feeds. Reviews will unlock after
        transaction is verified.
      </p>

      <div className="flex lg:flex-row flex-col items-center gap-4 bg-[#FBF7EA] p-3 rounded-[16px] mb-6">
        <img
          src={getImage(soldItemData?.images[0]?.image_url, PostFallBackImg)}
          alt="Product"
          width={82}
          height={82}
          className="rounded-[10px] object-cover"
        />
        <div>
          <p className="font-roboto text-[19px] font-bold mb-1">
            {soldItemData?.title}
          </p>
          <p className="flex justify-start gap-2 items-center text-[#252525] font-roboto text-[16px] font-normal">
            <ReactSVG src={Tag} />
            <span>Price:</span> <strong>${soldItemData?.price}</strong>
          </p>
        </div>
      </div>

      <div className="mb-5">
        <div className="relative w-full">
          <label>
            Select User <span className="text-red-500">*</span>
          </label>
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between border border-gray-300 rounded-lg p-2 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span>{selected?.label || "Select User"}</span>
            </div>
            <img src={DownArrow} alt="" />
          </div>

          {open && (
            <div className="absolute mt-1 w-full border border-gray-200 rounded bg-white shadow-md z-10">
              {users.map((item: any) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleSelectBuyer(item)}
                >
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex lg:flex-row flex-col justify-start gap-2">
        <CommonButton
          label="Cancel"
          onClick={onClose}
          buttonContainerStyle="!w-fit !px-[60px] border border-[#556B2F] text-sm font-medium text-[#252525] rounded-[6px]"
        />

        <CommonButton
          label="Mark as Sold"
          left_icon={BoxTick}
          onClick={onSoldClick}
          buttonContainerStyle="!w-fit !px-[40px] !text-[16px] text-white !font-roboto !font-semibold items-center justify-center bg-[var(--color-bg-golden)]"
        />
      </div>
    </ModalStructure>
  );
};

export default MarkAsSoldModal;
