import { useEffect, useState } from "react";
import CommonButton from "@components/Buttons/CommonButton";
import {
  NotFound,
  PostFallBackImg,
  Statusup,
  Tag,
} from "@components/Global/Icon";
import { getImage } from "@src/utils/GetImageUrl";
import { useLocation, useNavigate } from "react-router-dom";
import { ReactSVG } from "react-svg";
import { GetMineProducts } from "@src/api/Services/ProductServices";
import { getAddons } from "@src/api/Services/Admin/AddonsServices";
import { formatDistanceToNow } from "date-fns";
import ModalStructure from "@src/components/ModalStructure/ModalStructure";

interface Product {
  id?: number;
  title?: string;
  price?: number;
  images?: { image_url: string }[];
  allocatedBumps?: number;
  bumpsUsed?: number;
  creator?: any;
}

const BumpToTop = ({ isVisible, onClose, data }: any) => {
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [bump, setBump] = useState<any>([]);

  const fetchProduct = async () => {
    if (!data?.id) return;
    try {
      const resp = await GetMineProducts("active");

      if (resp?.success) {
        const found = resp.payload.records.find(
          (item: Product) => item.id === data?.id,
        );

        setProduct(found || null);
      }
    } catch (error) {
      throw error;
    }
  };

  const fetchAddons = async () => {
    try {
      const res = await getAddons();
      if (res?.success == true) {
        const bumpAddon = res?.payload?.records?.find((addons: any) =>
          addons.type.toLowerCase().includes("bump"),
        );
        setBump(bumpAddon);
      }
    } catch (error) {
      throw error;
    }
  };

  const handlePurchaseAddons = async (product: any) => {
    const payload = {
      ...product,
      bump: true,
    };
    navigate("/bump-payment", { state: [payload] });
  };

  useEffect(() => {
    fetchAddons();
    fetchProduct();
  }, [data?.id]);

  // if (!product) {
  //   return (
  //     <div className="flex flex-col justify-center items-center my-10">
  //       <img src={NotFound} alt="not found" />
  //       <p className="text-lg text-center text-gray-800 font-medium">
  //         No Listing Found. Failed to load
  //       </p>
  //       <CommonButton
  //         label="Back"
  //         onClick={() => navigate(-1)}
  //         buttonContainerStyle="!w-fit !px-[40px] mt-4 border border-gray-400 text-sm font-medium text-[#252525] rounded-[6px]"
  //       />
  //     </div>
  //   );
  // }

  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="lg:max-w-[560px] w-full !overflow-y-auto"
    >
      <div className="w-full!">
        <div className="">
          <h3 className="!text-[30px] font-khula font-bold mb-6 text-center">
            Bump Your Listing
          </h3>
          <p className="text-[#252525] font-roboto text-[14px] font-normal mb-6 text-center">
            Bumping your listing refreshes it and moves it back to the top of
            search results. Featured listings keep their featured status
          </p>

          <div className="flex lg:flex-row items-center gap-4 bg-[var(--color-bg-light-brown)] p-3 rounded-[16px] mb-6">
            <img
              src={getImage(product?.images?.[0]?.image_url, PostFallBackImg)}
              alt={product?.title}
              className="rounded-[10px] object-cover w-26 h-20"
            />
            <div></div>
            <div className="flex flex-col">
              <h4 className="font-roboto text-[20px] font-bold">
                {product?.title}
              </h4>
              <p className="flex justify-start gap-2 items-center text-[#252525] font-roboto text-[16px] font-normal mt-1">
                <ReactSVG src={Tag} />
                <span>Price:</span>
                <strong>${product?.price}</strong>
              </p>
            </div>
          </div>

          <div className="p-4 mb-6 text-sm text-[#252525]">
            <p>
              <strong>Bump Price:</strong> ${bump?.price || 0}
            </p>
            <p>
              <strong>Bumps Left:</strong>{" "}
              {product?.creator?.allocatedBumps - product?.creator?.bumpsUsed ||
                0}
            </p>
            <p>
              <strong>Last Bumped: </strong>
              {product?.creator?.last_bump_used
                ? formatDistanceToNow(
                    new Date(product.creator.last_bump_used),
                    {
                      addSuffix: true,
                    },
                  )
                : "N/A"}
            </p>
          </div>

          <div className="flex lg:flex-row flex-col  justify-center gap-2">
            <CommonButton
              label="Cancel"
              onClick={onClose}
              buttonContainerStyle="lg:!w-fit !px-[60px] border border-[#556B2F] text-sm font-medium text-[#252525] rounded-[6px]"
            />

            <CommonButton
              label="Bump Now"
              left_icon={Statusup}
              onClick={() => handlePurchaseAddons(product)}
              buttonContainerStyle="lg:!w-fit !px-[40px] !text-[16px] text-white !font-roboto !font-semibold items-center justify-center bg-[var(--color-bg-golden)]"
            />
          </div>
        </div>
      </div>
    </ModalStructure>
  );
};

export default BumpToTop;
