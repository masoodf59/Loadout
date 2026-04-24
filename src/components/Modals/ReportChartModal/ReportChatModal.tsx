import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import {
  BlankSquare,
  CircleFilled,
  CircleUnFilled,
  GalleyUpload,
  Refreshwhite,
} from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import ModalStructure from "@components/ModalStructure/ModalStructure";

interface MarkAsSoldProps {
  isVisible: boolean;
  onClose: () => void;
}

type UserData = {
  title_product: string;
  price: string;
  zipCode: string;
  number: string;
  zipcode: string;
  description: string;
  country: string;
  state: string;
  city: string;
  shippingTerm: boolean;
  shippingTerms: boolean;
};

const shippingOptions = [
  {
    id: "scam",
    label: "Suspected scam or fraud",
  },
  {
    id: "payment",
    label: "Pressuring off-platform payment (F&F, wire, gift cards, etc.)",
  },
  {
    id: "language",
    label: "Abusive or threatening language",
  },
  {
    id: "spam",
    label: "Harassment or spam",
  },
  {
    id: "other",
    label: "Other (please describe)",
  },
];

const ReportChatModal: React.FC<MarkAsSoldProps> = ({ isVisible, onClose }) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<UserData>({});

  const [showImages, setShowImages] = useState<File[]>([]);
  const selectedTerms = watch("shippingTerms");

  const profileInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const onSubmit = async (data: UserData) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value as string);
      });

      if (profileInputRef.current?.files?.[0]) {
        formData.append("image", profileInputRef.current.files[0]);
      }

      showImages.forEach((file) => {
        formData.append("images[]", file);
      });
      reset();
      setShowImages([]);

      if (galleryInputRef.current) galleryInputRef.current.value = "";
    } catch (error) {
      throw error;
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setShowImages((prev) => [...prev, ...files]);
    }
  };

  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="lg:max-w-[780px] w-full !overflow-y-auto"
    >
      <form onSubmit={handleSubmit(onSubmit)} className=" space-y-4 px-2.5">
        <h3 className="!text-3xl">Report Chat</h3>

        <div className="flex flex-col gap-6">
          {shippingOptions.map((option) => (
            <label key={option.id} className="flex gap-2 cursor-pointer">
              <input
                type="radio"
                value={option.id}
                {...register("shippingTerms", { required: true })}
                className="hidden"
              />
              <span className="w-5 h-5">
                {selectedTerms === option.id ? (
                  <img src={CircleFilled} alt="selected" className="w-5 h-5" />
                ) : (
                  <img
                    src={CircleUnFilled}
                    alt="not selected"
                    className="w-5 h-5"
                  />
                )}
              </span>
              <span>{option.label}</span>
            </label>
          ))}
          {errors.shippingTerm && (
            <p className="text-red-500 text-sm">
              Please select a shipping option
            </p>
          )}
        </div>

        <div className="w-full">
          <label className="font-semibold mb-2 block">Details (optional)</label>

          <textarea
            type="description"
            placeholder="Briefly describe what happened… Include price, date, and any promises made."
            className="w-full border p-2 py-5 rounded border-[var(--color-border-gray)] resize-none placeholder:text-[14px]"
            {...register("description", {
              required: "Phone number is required",
            })}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="gallery-upload " className="block mb-2 font-semibold">
            Include the chat transcript and any photos/files from this
            conversation.
          </label>

          <input
            id="gallery-upload"
            type="file"
            onChange={handleGalleryChange}
            ref={galleryInputRef}
            className="hidden"
          />

          <div className="flex gap-3 flex-wrap">
            {showImages.map((file, i) => (
              <div key={i} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  className="w-20 h-20 object-cover rounded-12 border"
                />
              </div>
            ))}

            {showImages && (
              <label
                htmlFor="gallery-upload"
                className="cursor-pointer text-center bg-[var(--color-bg-light-gray)] border-dashed border border-[#D5D7DA] w-full flex justify-center flex-col items-center py-6 rounded-12"
              >
                <img
                  src={GalleyUpload}
                  alt="Upload"
                  className=" opacity-70 w-fit"
                />
                <p className="text-[#535862]">Click or drag and drop</p>
              </label>
            )}
          </div>
        </div>
        <div className="flex gap-1 text-[14px] text-[#252525]">
          <img src={BlankSquare} alt="" />
          <p>Do you want to block this user?</p>
        </div>

        <CommonButton
          label="Submit Report"
          left_icon={Refreshwhite}
          buttonContainerStyle="text-white font-bold justify-center bg-[#574E35] rounded-full"
        />
      </form>
    </ModalStructure>
  );
};

export default ReportChatModal;
