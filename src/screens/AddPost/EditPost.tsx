import React, { useState, useRef, useEffect, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  arrowright,
  BlankSquare,
  DownArrow,
  FilledTick,
  PostFallBackImg,
} from "@components/Global/Icon";

import CommonButton from "@components/Buttons/CommonButton";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import MapboxAddressInput from "@src/components/Mapbox/MapboxAddressInput";

import { fetchCategories } from "@src/api/Services/PostProduct";
import { getImage } from "@src/utils/GetImageUrl";
import { RxCross2 } from "react-icons/rx";
import useUserStore from "@src/components/Store/UseAuthStore";
import { UpdateMineProduct } from "@src/api/Services/ProductServices";

/* ---------------- SCHEMA ---------------- */

const ProductSchema = z.object({
  title: z.string().min(1, "Title is required"),

  price: z
    .string()
    .min(1, "Price is required")
    .refine((val) => Number(val) > 0, {
      message: "Price must be greater than 0",
    }),

  shipping_terms: z
    .array(z.string())
    .min(1, "At least one shipping term is required"),

  zip_code: z.string().min(1, "Zipcode is required"),

  lat: z.number().refine((val) => val !== 0, {
    message: "Location is required",
  }),

  lng: z.number().refine((val) => val !== 0, {
    message: "Location is required",
  }),

  description: z.string().min(1, "Description is required"),

  images: z.array(z.any()).min(1, "At least one image is required"),

  what_include: z.string().optional(),

  category_id: z.number().min(1, "Category is required"),

  term_Options: z.string().min(1, "FFL term is required"),

  agree: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Terms of Service and Privacy policy",
  }),

  confirm: z.boolean().refine((val) => val === true, {
    message: "You must confirm compliance with local, state, and federal laws",
  }),
});

const FormSchema = z.object({
  products: z.array(ProductSchema).min(1),
});

type FormType = z.infer<typeof FormSchema>;

const shippingOptions = [
  { id: "in-person", label: "In-Person" },
  { id: "shipping", label: "Shipping" },
];

const termOptions = [
  { id: "ffl", label: "This item requires an FFL transfer" },
  { id: "no-ffl", label: "This item does not require an FFL transfer" },
];

/* ---------------- COMPONENT ---------------- */

const EditPost: React.FC = () => {
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const { user } = useUserStore();
  const navigate = useNavigate();
  const { state } = useLocation();
  const planName = user?.green_subscriptions[0]?.plan?.name?.toLowerCase();
  const [categoriesData, setCategoriesData] = useState<any[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<any[]>([]);
  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      products: [
        {
          title: "",
          price: "",
          shipping_terms: [],
          zip_code: "",
          lat: 0,
          lng: 0,
          description: "",
          images: [],
          what_include: "",
          category_id: 0,
          term_Options: "",
          agree: false,
          confirm: false,
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "products",
  });

  /* ---------------- IMAGE HANDLERS ---------------- */

  const handleGalleryChange = (pIndex: number, e: any) => {
    if (!e.target.files) return;

    const existing = watch(`products.${pIndex}.images`) || [];
    const newFiles = Array.from(e.target.files);
    const allFiles = [...existing, ...newFiles];

    if (allFiles.length > 10) {
      toast.error("You can upload up to 10 images");
      return;
    }

    setValue(`products.${pIndex}.images`, allFiles, { shouldValidate: true });
  };

  const handleSelectCategory = useCallback(
    (index: number, data: any) => {
      const updated = [...selectedCategories];
      updated[index] = data;
      setSelectedCategories(updated);

      setValue(`products.${index}.category_id`, data.id, {
        shouldValidate: true,
      });

      if (data?.name?.toLowerCase() === "firearms") {
        setValue(`products.${index}.term_Options`, "ffl", {
          shouldValidate: true,
          shouldDirty: true,
        });
      } else {
        setValue(`products.${index}.term_Options`, "", {
          shouldValidate: true,
          shouldDirty: true,
        });
      }

      setOpenIndex(null);
    },
    [selectedCategories, setValue],
  );

  const onSubmit = async (data: any) => {
    try {
      const newData = data?.products?.map((val: any) => {
        return {
          category_id: String(val?.category_id),
          title: val?.title,
          price: val?.price,
          zip_code: val?.zip_code,
          lat: val?.lat,
          lng: val?.lng,
          shipping_terms: val?.shipping_terms,
          what_include: val?.what_include,
          description: val?.description,
        };
      });
      const payload = newData ? newData[0] : {};

      const response = await UpdateMineProduct(state?.product?.id, payload);

      if (response?.success) {
        toast.success("Products listing successfully");
        navigate(-1);
        reset();
      } else {
        toast.error(response?.message || "Failed to list products");
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message
        ? error?.response?.data?.message
        : error?.message;
      toast.error(errorMessage || "Something went wrong while submitting");
    }
  };

  useEffect(() => {
    if (!state?.product) return;

    fetchCategories().then((res) => {
      const records = res?.payload?.records || [];

      setCategoriesData(records);

      const selectedCategory = records.find(
        (val: any) => String(val.id) === String(state.product.category_id),
      );

      if (selectedCategory) {
        setSelectedCategories([selectedCategory]);
      }
    });
  }, [state]);

  useEffect(() => {
    const product = state?.product;

    reset({
      products: [
        {
          title: product.title || "",
          price: String(product.price || ""),
          shipping_terms: product.shipping_terms || [],
          zip_code: String(product.zip_code) || "",
          lat: Number(product.lat) || 0,
          lng: Number(product.lng) || 0,
          description: product.description || "",
          images: product.images || [],
          what_include: product.what_include || "",
          category_id: product.category_id || "",
          term_Options: product.term_Options || "",
          agree: true,
          confirm: true,
        },
      ],
    });
  }, [state]);

  return (
    <div className="container pt-14 pb-20 lg:px-0 px-2.5">
      <nav className="px-6 text-sm text-gray-500 mb-8">
        <Link to="/">Home</Link> &gt;{" "}
        <span className="font-semibold text-black">Post a listing</span>
      </nav>

      <p className="text-center lg:text-4xl md:text-3xl text-3xl font-bold mb-3">
        Edit Listing
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-10 p-6 py-10 border border-[#D9D9D9] rounded-20 max-w-4xl m-auto"
      >
        {fields.map((field, index) => {
          const images = watch(`products.${index}.images`) || [];
          const terms = watch(`products.${index}.shipping_terms`) || [];
          const fflTerm = watch(`products.${index}.term_Options`);
          const selected = selectedCategories[index];
          const description = watch(`products.${index}.description`) || "";
          const whatInclude = watch(`products.${index}.what_include`) || "";

          return (
            <div
              key={field.id}
              className={`space-y-4  ${fields?.length > 1 ? "border p-3 border-gray-300 rounded-lg" : ""} `}
            >
              {/* CATEGORY */}
              <div className="relative w-full">
                <label>
                  Category <span className="text-red-500">*</span>
                </label>

                <div
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="flex items-center justify-between border border-gray-300 rounded p-2 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    {selected?.image && (
                      <img
                        src={getImage(
                          "https://api.loadoutp2p.com" + selected.image,
                          PostFallBackImg,
                        )}
                        className="w-9 h-9"
                      />
                    )}
                    <span className="text-lg">
                      {selected?.name || "Select Category"}
                    </span>
                  </div>
                  <img src={DownArrow} />
                </div>
                <p className="text-red-600 text-sm">
                  {errors?.products?.[index]?.category_id?.message}
                </p>
                {openIndex === index && (
                  <div className="absolute mt-1 w-full border border-gray-200 rounded bg-white shadow-md z-50 h-[30vh] overflow-y-scroll">
                    {categoriesData.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handleSelectCategory(index, item)}
                      >
                        <img
                          src={getImage(
                            "https://api.loadoutp2p.com" + item.image,
                            PostFallBackImg,
                          )}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-lg">{item.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* IMAGES */}
              <label className="inline-block mb-2">
                Images <span className="text-red-500">*</span>{" "}
                <span className="text-[#25252599] text-sm">
                  (Max 10, JPG/PNG/WebP)
                </span>
              </label>

              <input
                type="file"
                multiple
                onChange={(e) => handleGalleryChange(index, e)}
                ref={galleryInputRef}
                className="hidden"
              />

              <div className="flex gap-3 flex-wrap">
                {images.map((file: any, i: number) => {
                  console.log(file, "jkdghkldfjklgjfkl");
                  return (
                    <div key={i} className="relative">
                      <img
                        src={getImage(file?.image_url, PostFallBackImg)}
                        className="w-24 h-17 object-cover rounded-md"
                      />
                    </div>
                  );
                })}
              </div>
              <p className="text-red-600 text-sm">
                {errors?.products?.[index]?.images?.message}
              </p>

              {/* TITLE */}

              <PrimaryInput
                label="Title of Product"
                {...register(`products.${index}.title`, {
                  required: "Title is required",
                  maxLength: {
                    value: 30,
                    message: "Maximum 30 characters allowed",
                  },
                })}
                maxLength={30}
                error={errors?.products?.[index]?.title?.message}
              />

              {/* PRICE */}
              <PrimaryInput
                label="Price"
                type="number"
                // required
                {...register(`products.${index}.price`)}
                error={errors?.products?.[index]?.price?.message}
              />

              <div className="flex flex-col gap-2">
                <label className="font-semibold">
                  Shipping Terms<span className="text-red-500">*</span>
                </label>
                <div className="flex md:items-center gap-6 md:flex-row flex-col">
                  {shippingOptions.map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        value={option.id}
                        {...register(`products.${index}.shipping_terms`)}
                        className="hidden"
                      />
                      <span className="w-5 h-5 flex items-center justify-center">
                        {terms.includes(option.id) ? (
                          <img src={FilledTick} />
                        ) : (
                          <img src={BlankSquare} />
                        )}
                      </span>
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
                <p className="text-sm text-red-600">
                  {errors?.products?.[index]?.shipping_terms?.message}
                </p>
              </div>

              {/* ZIP */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold">
                  ZIP Code<span className="text-red-500">*</span>
                </label>

                <MapboxAddressInput
                  placeholder="Enter ZIP code"
                  zip={watch(`products.${index}.zip_code`)}
                  setZip={(v) =>
                    setValue(`products.${index}.zip_code`, String(v))
                  }
                  onSelect={(data: any) => {
                    setValue(`products.${index}.zip_code`, data.zip_code);
                    setValue(`products.${index}.lat`, data.lat);
                    setValue(`products.${index}.lng`, data.lng);
                  }}
                />
                <p className="text-red-600 text-sm">
                  {errors?.products?.[index]?.zip_code?.message}
                </p>
              </div>

              {/* DESCRIPTION */}
              <div className="relative">
                <PrimaryInput
                  label="Description"
                  type="textarea"
                  {...register(`products.${index}.description`, {
                    maxLength: {
                      value: 200,
                      message: "Maximum 200 characters allowed",
                    },
                  })}
                  maxLength={200}
                  className="pr-16 pb-6"
                />

                <span className="absolute bottom-2 right-3 text-xs text-gray-400">
                  {description?.length}/200
                </span>
              </div>

              {/* WHAT INCLUDED */}
              <div className="relative">
                <PrimaryInput
                  label="Additional Terms"
                  type="textarea"
                  {...register(`products.${index}.what_include`, {
                    maxLength: {
                      value: 200,
                      message: "Maximum 200 characters allowed",
                    },
                  })}
                  maxLength={200}
                  className="pr-16 pb-6"
                />

                <span className="absolute bottom-2 right-3 text-xs text-gray-400">
                  {whatInclude?.length}/200
                </span>
              </div>

              {/* FFL TERMS */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold">
                  FFL Terms<span className="text-red-500">*</span>
                </label>

                {termOptions.map((option) => (
                  <label
                    key={option.id}
                    className="flex flex-wrap items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      value={option.id}
                      {...register(`products.${index}.term_Options`)}
                      className="hidden"
                    />
                    <span className="w-5 h-5 flex items-center justify-center">
                      {fflTerm === option.id ? (
                        <img src={FilledTick} />
                      ) : (
                        <img src={BlankSquare} />
                      )}
                    </span>
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
              <p className="text-red-600 text-sm">
                {errors?.products?.[index]?.term_Options?.message}
              </p>
              <hr className="text-gray-300" />
              {/* AGREE */}
              <label className="flex items-center flex-wrap gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register(`products.${index}.agree`)}
                  className="hidden"
                />
                <span className="w-5 h-5 flex items-center justify-center">
                  {watch(`products.${index}.agree`) ? (
                    <img src={FilledTick} />
                  ) : (
                    <img src={BlankSquare} />
                  )}
                </span>
                <span>
                  I agree to Loadout's{" "}
                  <strong
                    className="underline"
                    onClick={() => navigate("/termsofuse")}
                  >
                    Terms of Service
                  </strong>{" "}
                  and{" "}
                  <strong
                    className="underline"
                    onClick={() => navigate("/privacypolicy")}
                  >
                    Privacy Policy
                  </strong>{" "}
                  .
                </span>
              </label>
              <p className="text-red-600 text-sm">
                {errors?.products?.[index]?.agree?.message}
              </p>

              {/* CONFIRM */}
              <label className="flex items-center flex-wrap gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register(`products.${index}.confirm`)}
                  className="hidden"
                />
                <span className="w-5 h-5 flex items-center justify-center">
                  {watch(`products.${index}.confirm`) ? (
                    <img src={FilledTick} />
                  ) : (
                    <img src={BlankSquare} />
                  )}
                </span>
                <span>
                  I confirm that this sale complies with all applicable local,
                  state, and federal laws.
                </span>
              </label>
              <p className="text-red-600 text-sm">
                {errors?.products?.[index]?.confirm?.message}
              </p>
            </div>
          );
        })}

        <CommonButton
          label="Edit Listing"
          type="submit"
          left_icon={arrowright}
          disabled={isSubmitting}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
      </form>
    </div>
  );
};

export default EditPost;
