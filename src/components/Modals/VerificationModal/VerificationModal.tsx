import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  arrowright,
  BlackPlusIcon,
  BlankSquare,
  FilledTick,
  GalleyUpload,
  SmsGrayIcon,
  UserGrayIcon,
} from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import { toast } from "sonner";
import { RxCross2 } from "react-icons/rx"; // ✅ Cross icon
import { VerifyPurchasePlan } from "@src/api/Services/PlanServices";
import useUserStore from "@src/components/Store/UseAuthStore";

interface VerificationModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const schema = z.object({
  username: z.string().nonempty("Username is required"),
  email: z.string().email("Invalid email format").nonempty("Email is required"),
  id_front: z
    .any()
    .refine((file) => file instanceof File, "Front ID image is required"),
  id_back: z
    .any()
    .refine((file) => file instanceof File, "Back ID image is required"),
  image: z
    .any()
    .refine((file) => file instanceof File, "Selfie image is required"),
  shipping_terms: z
    .string()
    .nonempty("You must accept the terms and conditions"),
});

type FormData = z.infer<typeof schema>;

const VerificationModal: React.FC<VerificationModalProps> = ({
  isVisible,
  onClose,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      shipping_terms: "",
    },
  });
  const { user } = useUserStore();
  const [idFront, setIdFront] = useState<File | null>(null);
  const [idBack, setIdBack] = useState<File | null>(null);
  const [selfie, setSelfie] = useState<File | null>(null);
  const selectedTerms = watch("shipping_terms");
  const idFrontRef = useRef<HTMLInputElement | null>(null);
  const idBackRef = useRef<HTMLInputElement | null>(null);
  const selfieRef = useRef<HTMLInputElement | null>(null);

  const onSubmit = async (data: FormData) => {
    try {
      const formData = new FormData();
      formData.append("username", data.username);
      formData.append("email", data.email);
      formData.append("id_front", data.id_front);
      formData.append("id_back", data.id_back);
      formData.append("image", data.image);
      const resp = await VerifyPurchasePlan(formData);
      if (resp?.success == true) {
        toast.success("Verification submitted successfully!");
        reset();
        setIdFront(null);
        setIdBack(null);
        setSelfie(null);
      } else {
        toast.error(resp?.message);
      }
    } catch (error) {
      toast.error("Error while submitting verification form");
    }
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "id_front" | "id_back" | "image",
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue(field, file);
      if (field === "id_front") setIdFront(file);
      if (field === "id_back") setIdBack(file);
      if (field === "image") setSelfie(file);
    }
  };
  const handleRemoveFile = (field: "id_front" | "id_back" | "image") => {
    setValue(field, null as any);
    if (field === "id_front") setIdFront(null);
    if (field === "id_back") setIdBack(null);
    if (field === "image") setSelfie(null);
  };

  useEffect(() => {
    setValue("username", user?.username || "");
    setValue("email", user?.email || "");
  }, [isVisible]);

  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="max-w-[780px] !overflow-y-auto"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-2.5">
        <h3 className="!text-3xl">Verification For Pro Subscription</h3>
        <p className="text-[#252525]">
          ID verification is optional. Complete this check to get your Verified
          badge
        </p>

        {/* Username */}
        <div className="w-full relative">
          <label className="font-semibold mb-2 block">
            Username<span className="text-red-500">*</span>
          </label>
          <img
            src={UserGrayIcon}
            alt=""
            className="absolute right-3 bottom-4"
          />
          <input
            placeholder="Enter your username"
            className="w-full border p-3 rounded-full border-[var(--color-border-gray)] placeholder:text-[14px] bg-gray-200"
            {...register("username")}
            disabled
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="w-full relative">
          <label className="font-semibold mb-2 block">
            Email Address<span className="text-red-500">*</span>
          </label>
          <img src={SmsGrayIcon} alt="" className="absolute right-3 bottom-4" />
          <input
            placeholder="Enter your email"
            className="w-full border p-3 rounded-full border-[var(--color-border-gray)] bg-gray-200 placeholder:text-[14px]"
            {...register("email")}
            disabled
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* ID Front */}
        <div>
          <label className="block mb-2 font-semibold">
            Upload ID Card Front<span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            ref={idFrontRef}
            onChange={(e) => handleFileChange(e, "id_front")}
            className="hidden"
          />
          <div
            className="flex flex-col items-center justify-center border border-dashed border-[#D5D7DA] bg-[var(--color-bg-light-gray)] py-6 rounded-12 cursor-pointer relative"
            onClick={() => idFrontRef.current?.click()}
          >
            {idFront ? (
              <>
                <img
                  src={URL.createObjectURL(idFront)}
                  alt="ID Front"
                  className="w-20 h-20 object-cover rounded-12"
                />
                {/* ✅ Cross icon */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile("id_front");
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full shadow p-1 hover:bg-gray-200"
                >
                  <RxCross2 className="text-gray-600 text-lg" />
                </button>
              </>
            ) : (
              <>
                <img
                  src={GalleyUpload}
                  alt="Upload"
                  className="opacity-70 w-fit"
                />
                <p className="text-[#535862]">
                  Click or drag to upload front ID
                </p>
              </>
            )}
          </div>
          {errors?.id_front && (
            <p className="text-red-500 text-sm">{errors?.id_front?.message}</p>
          )}
        </div>

        {/* ID Back */}
        <div>
          <label className="block mb-2 font-semibold">
            Upload ID Card Back<span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            ref={idBackRef}
            onChange={(e) => handleFileChange(e, "id_back")}
            className="hidden"
          />
          <div
            className="flex flex-col items-center justify-center border border-dashed border-[#D5D7DA] bg-[var(--color-bg-light-gray)] py-6 rounded-12 cursor-pointer relative"
            onClick={() => idBackRef.current?.click()}
          >
            {idBack ? (
              <>
                <img
                  src={URL.createObjectURL(idBack)}
                  alt="ID Back"
                  className="w-20 h-20 object-cover rounded-12"
                />
                {/* ✅ Cross icon */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile("id_back");
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full shadow p-1 hover:bg-gray-200"
                >
                  <RxCross2 className="text-gray-600 text-lg" />
                </button>
              </>
            ) : (
              <>
                <img
                  src={BlackPlusIcon}
                  alt="Upload"
                  className="opacity-70 w-fit"
                />
                <p className="text-[#535862]">
                  Click or drag to upload back ID
                </p>
              </>
            )}
          </div>
          {errors?.id_back && (
            <p className="text-red-500 text-sm">{errors?.id_back?.message}</p>
          )}
        </div>

        {/* Selfie */}
        <div>
          <label className="block mb-2 font-semibold">
            Upload Clear Selfie<span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            ref={selfieRef}
            onChange={(e) => handleFileChange(e, "image")}
            className="hidden"
          />
          <div
            className="flex flex-col items-center justify-center border border-dashed border-[#D5D7DA] bg-[var(--color-bg-light-gray)] py-6 rounded-12 cursor-pointer relative"
            onClick={() => selfieRef.current?.click()}
          >
            {selfie ? (
              <>
                <img
                  src={URL.createObjectURL(selfie)}
                  alt="Selfie"
                  className="w-20 h-20 object-cover rounded-12"
                />
                {/* ✅ Cross icon */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile("image");
                  }}
                  className="absolute top-2 right-2 bg-white rounded-full shadow p-1 hover:bg-gray-200"
                >
                  <RxCross2 className="text-gray-600 text-lg" />
                </button>
              </>
            ) : (
              <>
                <img
                  src={GalleyUpload}
                  alt="Upload"
                  className="opacity-70 w-fit"
                />
                <p className="text-[#535862]">Click or drag to upload selfie</p>
              </>
            )}
          </div>
          {errors?.image && (
            <p className="text-red-500 text-sm">{errors?.image?.message}</p>
          )}
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3">
          <label className="flex gap-2 cursor-pointer">
            <input
              type="checkbox"
              value="accepted"
              {...register("shipping_terms")}
              className="hidden"
            />
            <span className="w-7 h-7">
              {selectedTerms === "accepted" ? (
                <img src={FilledTick} alt="selected" className="w-7 h-7" />
              ) : (
                <img src={BlankSquare} alt="not selected" className="w-7 h-7" />
              )}
            </span>
            <span>
              I consent to the capture and verification of my identity documents
              for the purpose of account verification. Data is encrypted and
              handled per the Privacy Policy.
            </span>
          </label>
        </div>
        {errors?.shipping_terms && (
          <p className="text-red-500 text-sm">
            {errors?.shipping_terms?.message}
          </p>
        )}

        <CommonButton
          label="Submit Verification"
          type="submit"
          left_icon={arrowright}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
      </form>
    </ModalStructure>
  );
};

export default VerificationModal;

// import React, { useState, useRef } from "react";
// import { useForm } from "react-hook-form";
// import {
//   arrowright,
//   BlackPlusIcon,
//   BlankSquare,
//   FilledTick,
//   GalleyUpload,
//   SmsGrayIcon,
//   UserGrayIcon,
// } from "@components/Global/Icon";
// import CommonButton from "@components/Buttons/CommonButton";
// import ModalStructure from "@components/ModalStructure/ModalStructure";
// import { toast } from "sonner";

// interface MarkAsSoldProps {
//   isVisible: boolean;
//   onClose: () => void;
// }

// type UserData = {
//   title_product: string;
//   price: string;
//   zipCode: string;
//   number: string;
//   zipcode: string;
//   description: string;
//   country: string;
//   state: string;
//   city: string;
//   shippingTerm: boolean;
//   shippingTerms: boolean;
// };

// const shippingOptions = [
//   {
//     id: "shipping",
//     label:
//       "I consent to the capture and verification of my identity documents for the purpose of account verification. Data is encrypted and handled per the Privacy Policy",
//   },
// ];

// const VerificationModal: React.FC<MarkAsSoldProps> = ({
//   isVisible,
//   onClose,
// }) => {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     formState: { errors },
//   } = useForm<UserData>({});

//   const [showImages, setShowImages] = useState<File[]>([]);
//   const selectedTerms = watch("shippingTerms");

//   const profileInputRef = useRef<HTMLInputElement | null>(null);
//   const galleryInputRef = useRef<HTMLInputElement | null>(null);

//   const onSubmit = async (data: UserData) => {
//     try {
//       const formData = new FormData();

//       Object.entries(data).forEach(([key, value]) => {
//         formData.append(key, value as string);
//       });

//       if (profileInputRef.current?.files?.[0]) {
//         formData.append("image", profileInputRef.current.files[0]);
//       }

//       showImages.forEach((file) => {
//         formData.append("images[]", file);
//       });
//       reset();
//       setShowImages([]);

//       if (galleryInputRef.current) galleryInputRef.current.value = "";
//     } catch (error:any) {
//       toast.error("Error while submitting:", error);
//     }
//   };

//   const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       const files = Array.from(e.target.files);
//       setShowImages((prev) => [...prev, ...files]);
//     }
//   };

//   return (
//     <ModalStructure
//       isVisible={isVisible}
//       onClose={onClose}
//       modalClassName="max-w-[780px] !overflow-y-auto"
//     >
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className=" space-y-4 px-2.5"
//       >
//         <h3 className="!text-3xl">Verification For Pro Subscription</h3>
//         <p className="text-[#252525]">
//           Pro status requires ID verification. Complete this quick check to
//           unlock your upgrade.
//         </p>

//         <div className="w-full relative">
//           <label className=" font-semibold mb-2 block">
//             Username<span className="text-red-500">*</span>
//           </label>
//           <img src={UserGrayIcon} alt="" className="absolute right-3 bottom-4" />
//           <input
//             placeholder="Enter your username"
//             className="w-full border p-3 rounded-full border-[var(--color-border-gray)] placeholder:text-[14px]"
//             {...register("title_product", {
//               required: "Title of Product is required",
//             })}
//           />
//           {errors.title_product && (
//             <p className="text-red-500 text-sm">
//               {errors.title_product.message}
//             </p>
//           )}
//         </div>

//         <div className="w-full relative">
//           <label className="font-semibold mb-2 block">
//             Email Address<span className="text-red-500">*</span>
//           </label>
//            <img src={SmsGrayIcon} alt="" className="absolute right-3 bottom-4" />
//           <input
//             placeholder="Enter your email"
//             className="w-full border p-3 rounded-full border-[var(--color-border-gray)] placeholder:text-[14px]"
//             {...register("price", {
//               required: "Email is required",
//             })}
//           />
//           {errors.price && (
//             <p className="text-red-500 text-sm">{errors.price.message}</p>
//           )}
//         </div>

//         <div>
//           <label htmlFor="gallery-upload " className="block mb-2 font-semibold">
//             Goverment ID Card Images: (both front and back)
//           </label>

//           <input
//             id="gallery-upload"
//             type="file"
//             onChange={handleGalleryChange}
//             ref={galleryInputRef}
//             className="hidden"
//           />

//           <div className="flex gap-3 flex-wrap">
//             {showImages.map((file, i) => (
//               <div key={i} className="relative">
//                 <img
//                   src={URL.createObjectURL(file)}
//                   alt="preview"
//                   className="w-20 h-20 object-cover rounded-12 border"
//                 />
//               </div>
//             ))}

//             {showImages && (
//               <label
//                 htmlFor="gallery-upload"
//                 className="cursor-pointer text-center bg-[var(--color-bg-light-gray)] border-dashed border border-[#D5D7DA] w-full flex justify-center flex-col items-center py-6 rounded-12"
//               >
//                 <img
//                   src={GalleyUpload}
//                   alt="Upload"
//                   className=" opacity-70 w-fit"
//                 />
//                 <p className="text-[#535862]">Click or drag and drop</p>
//               </label>
//             )}
//           </div>
//         </div>

//         <div>
//           <input
//             id="gallery-upload"
//             type="file"
//             onChange={handleGalleryChange}
//             ref={galleryInputRef}
//             className="hidden"
//           />

//           <div className="flex gap-3 flex-wrap">
//             {showImages.map((file, i) => (
//               <div key={i} className="relative">
//                 <img
//                   src={URL.createObjectURL(file)}
//                   alt="preview"
//                   className="w-20 h-20 object-cover"
//                 />
//               </div>
//             ))}

//             {showImages && (
//               <label
//                 htmlFor="gallery-upload"
//                 className="cursor-pointer text-center border border-[#D5D7DA] w-full flex justify-center items-center py-3 rounded-12"
//               >
//                 <img
//                   src={BlackPlusIcon}
//                   alt="Upload"
//                   className=" opacity-70 w-fit"
//                 />
//                 <p className="text-[#535862]">Upload ID card front image</p>
//               </label>
//             )}
//           </div>
//         </div>

//         <div>
//           <label htmlFor="gallery-upload " className="block mb-2 font-semibold">
//             Upload Clear Selfie
//           </label>

//           <input
//             id="gallery-upload"
//             type="file"
//             onChange={handleGalleryChange}
//             ref={galleryInputRef}
//             className="hidden"
//           />

//           <div className="flex gap-3 flex-wrap">
//             {showImages.map((file, i) => (
//               <div key={i} className="relative">
//                 <img
//                   src={URL.createObjectURL(file)}
//                   alt="preview"
//                   className="w-20 h-20 object-cover rounded border"
//                 />
//               </div>
//             ))}

//             {showImages && (
//               <label
//                 htmlFor="gallery-upload"
//                 className="cursor-pointer text-center bg-[var(--color-bg-light-gray)] border-dashed border border-[#D5D7DA] w-full flex justify-center flex-col items-center py-6 rounded-12"
//               >
//                 <img
//                   src={GalleyUpload}
//                   alt="Upload"
//                   className=" opacity-70 w-fit"
//                 />
//                 <p className="text-[#535862]">Click or drag and drop</p>
//               </label>
//             )}
//           </div>
//         </div>

//         <div className="flex items-center gap-6">
//           {shippingOptions.map((option) => (
//             <label key={option.id} className="flex gap-2 cursor-pointer">
//               <input
//                 type="radio"
//                 value={option.id}
//                 {...register("shippingTerms", { required: true })}
//                 className="hidden"
//               />
//               <span className="w-5 h-5">
//                 {selectedTerms === option.id ? (
//                   <img src={FilledTick} alt="selected" className="w-5 h-5" />
//                 ) : (
//                   <img
//                     src={BlankSquare}
//                     alt="not selected"
//                     className="w-5 h-5"
//                   />
//                 )}
//               </span>
//               <span>{option.label}</span>
//             </label>
//           ))}
//           {errors.shippingTerm && (
//             <p className="text-red-500 text-sm">
//               Please select a shipping option
//             </p>
//           )}
//         </div>

//         <CommonButton
//           label="Post Now"
//           left_icon={arrowright}
//           buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
//         />
//       </form>
//     </ModalStructure>
//   );
// };

// export default VerificationModal;
