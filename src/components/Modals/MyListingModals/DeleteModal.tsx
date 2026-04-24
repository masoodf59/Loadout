import CommonButton from "@components/Buttons/CommonButton";
import {
  Gun,
  LocationBlack,
  PostFallBackImg,
  WhiteTrash,
} from "@components/Global/Icon";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import { DeleteMineProduct } from "@src/api/Services/ProductServices";
import { getImage } from "@src/utils/GetImageUrl";
import { useState } from "react";
import { ReactSVG } from "react-svg";

interface DeletePostModalProps {
  isVisible: boolean;
  onClose: () => void;
  onDelete: () => void;
  productId?: number;
  loading?: boolean;
  itemData?: any;
}

const DeleteModal: React.FC<DeletePostModalProps> = ({
  isVisible,
  onClose,
  productId,
  onDelete,
  loading,
  itemData,
}) => {
  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="lg:max-w-[691px] w-full !overflow-y-auto"
    >
      <h3 className="!text-2xl font-bold mb-4">Delete Post</h3>
      <p className="text-[#252525B2] mb-5">
        Listing will be removed from feeds. Reviews will unlock after
        transaction is verified.
      </p>

      <div className="flex lg:flex-row flex-col items-center gap-4 p-3 rounded mb-6 bg-[var(--color-bg-light-brown)]">
        <img
          src={getImage(itemData?.images[0]?.image_url, PostFallBackImg)}
          alt="Product"
          width={106}
          height={82}
          className="rounded-[10px] object-cover"
        />
        <div>
          <h4 className="font-semibold">{itemData?.title}</h4>
          <ul className="grid lg:grid-cols-2 grid-cols-1 gap-x-12 mb-1.5">
            <li className="text-[#252525] flex gap-1.5 items-center">
              <ReactSVG src={LocationBlack} /> Location:{" "}
              <strong>{itemData?.zip_code}</strong>{" "}
            </li>
            <li className=" text-[#252525] flex gap-1.5 items-center">
              <ReactSVG src={LocationBlack} /> Photos:
              <strong>{itemData?.images?.length}</strong>
            </li>
            <li className=" text-[#252525] flex gap-1.5 items-center">
              <ReactSVG src={LocationBlack} /> Category:{" "}
              <strong>{itemData?.category?.name}</strong>
            </li>
            <li className=" text-[#252525] flex gap-1.5 items-center">
              <ReactSVG src={LocationBlack} /> Price:{" "}
              <strong>${itemData?.price}</strong>
            </li>
          </ul>
          <p className="text-[22px] font-bold">${itemData?.price}</p>
        </div>
      </div>

      <div className="flex lg:flex-row flex-col justify-start gap-2">
        <CommonButton
          label="Cancel"
          onClick={onClose}
          buttonContainerStyle=" !px-[60px] border border-[#556B2F] text-sm font-medium text-[#252525] rounded-[6px]"
        />

        <CommonButton
          label="Confirm Delete"
          onClick={onDelete}
          left_icon={WhiteTrash}
          disabled={loading}
          buttonContainerStyle="!px-[40px] !text-[16px] text-white !font-roboto !font-semibold items-center justify-center bg-[var(--color-bg-golden)]"
        />
      </div>
    </ModalStructure>
  );
};

export default DeleteModal;
