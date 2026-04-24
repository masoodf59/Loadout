import CommonButton from "@components/Buttons/CommonButton";
import { PostFallBackImg, Statusup, Tag } from "@components/Global/Icon";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import type { Product } from "@data/ProductData";
import { getImage } from "@src/utils/GetImageUrl";
import { ReactSVG } from "react-svg";

interface BumpToTopProps {
  isVisible: boolean;
  onClose: () => void;
  onBumpClick: (id: string | number) => void;
  // productId?: string | number;
  product?: any;
}

const BumpToTopModal: React.FC<BumpToTopProps> = ({
  isVisible,
  onClose,
  onBumpClick,
  // productId,
  product,
}) => {
  if (!product) return null;
  return (
    <>
      <ModalStructure
        isVisible={isVisible}
        onClose={onClose}
        modalClassName="lg:max-w-[630px] w-full !overflow-y-auto"
      >
        <h3 className="!text-[30px] font-khula font-bold mb-6">Bump to Top</h3>
        <p className="text-[#252525] font-roboto text-[14px] font-normal mb-6">
          Boost your listing to top of search list and gain more customer
        </p>

        <div className="flex lg:flex-row flex-col items-center gap-4 bg-[var(--color-bg-light-brown)] p-3 rounded-[16px] mb-6">
          <img
            src={getImage(product?.images[0]?.image_url, PostFallBackImg)}
            alt={product?.title}
            width={106}
            height={82}
            className="rounded-[10px] object-cover"
          />
          <div>
            <h4 className="font-roboto text-[20px] font-bold mb-3">
              {product?.title}
            </h4>
            <p className="flex justify-start gap-2 items-center text-[#252525] font-roboto text-[16px] font-normal mt-1">
              <ReactSVG src={Tag} />
              <span>Price:</span>
              {""} <strong>${product?.price}</strong>
            </p>
          </div>
        </div>

        <h3 className="font-roboto font-semibold !text-[15px] ">Features:</h3>
        <ul className="list-disc list-inside text-sm text-[#252525] font-roboto font-normal space-y-1 mb-6">
          <li>Moves to top of Most Recent & relevant category feeds</li>
          <li>No new listing created (same URL, messages safe)</li>
          <li>Best results with strong Photo/Title</li>
        </ul>

        <h3 className="font-roboto font-semibold !text-[15px] ">Bump Price:</h3>
        <div className="p-4 mb-6 text-sm text-[#252525]">
          <p className="mb-1">
            <strong>Free bumps left:</strong> 1 (Basic) — warna
          </p>
          <p>
            <strong>Price:</strong> $0.25 per bump
          </p>
        </div>

        <h3 className="font-roboto font-semibold !text-[15px] ">Pay with:</h3>
        <div className="mb-4">
          <div className="flex items-center justify-between border border-[#D9D9D9] p-3 rounded text-[#252525]">
            <span>Visa •••• {4242}</span>
            <button className="text-[#0070f3] text-sm underline">Change</button>
          </div>
        </div>

        <div className="flex lg:flex-row flex-col justify-start gap-2">
          <CommonButton
            label="Cancel"
            onClick={onClose}
            buttonContainerStyle="!w-fit !px-[60px] border border-[#556B2F] text-sm font-medium text-[#252525] rounded-[6px]"
          />

          <CommonButton
            label="Bump Now"
            left_icon={Statusup}
            onClick={() => product?.id && onBumpClick(product?.id)}
            buttonContainerStyle="!w-fit !px-[40px] !text-[16px] text-white !font-roboto !font-semibold items-center justify-center bg-[var(--color-bg-golden)]"
          />
        </div>
      </ModalStructure>
    </>
  );
};

export default BumpToTopModal;
