import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  arrowright,
  BlankSquare,
  DownArrow,
  FilledTick,
  GalleyUpload,
} from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import { Link } from "react-router-dom";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { zodResolver } from "@hookform/resolvers/zod";
import type z from "zod";
import TicketSchema from "./TicketSchema";
import { CreateTicket } from "@src/api/Services/TickerServices";
import { toast } from "sonner";
import { RxCross2 } from "react-icons/rx";
import useUserStore from "@src/components/Store/UseAuthStore";

type TicketFormValues = z.infer<typeof TicketSchema>;

const categoriesOption = [
  { id: "Bug", label: "Bug / Technical Issue" },
  { id: "Buyer", label: "Buyer Issue" },
  { id: "Other", label: "Other" },
];

const priorityOptions = [
  { id: "high", label: "High" },
  { id: "low", label: "Low" },
  { id: "normal", label: "Normal" },
];

const Tickets = () => {
  const { user } = useUserStore();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isLoading },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(TicketSchema),
  });
  const roleValue = watch("role");
  const [showImages, setShowImages] = useState<File[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(categoriesOption[0]);
  const [openCategory, setOpenCategory] = useState(false);

  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const onSubmit = async (data: TicketFormValues) => {
    try {
      const formData = new FormData();
      formData.append("role", data.role);
      formData.append("username", data.username);
      formData.append("email", data.email);
      formData.append("category", selectedCategory.label);
      formData.append("subject", data.subject);
      formData.append("message", data.message);

      if (data.priority) {
        formData.append("priority", data.priority);
      }

      if (showImages.length > 0) {
        showImages.forEach((file) => {
          formData.append("file", file);
        });
      }

      const result = await CreateTicket(formData);
      if (result?.success == true) {
        toast.success(result?.message);
        reset();
        setShowImages([]);
      }
    } catch (err: any) {
      const errorMessage = err?.message ? err?.message : err?.data?.message;
      toast.error(errorMessage);
    }
  };

  const handleRemoveItem = (index: number) => {
    const filterImages = showImages?.filter((_, ind) => ind !== index);
    setShowImages(filterImages);
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setShowImages((prev) => [...prev, ...files]);
    }
  };

  useEffect(() => {
    setValue("email", user?.email || "");
    setValue("username", user?.username || "");
    setValue("priority", "normal");
    setValue("role", "");
  }, [user]);

  return (
    <div className="container lg:pt-14 lg:pb-20 py-10 px-2.5">
      <nav className="px-6 text-sm text-gray-500 mb-8">
        <Link to="/">Home</Link> &gt;{" "}
        <span className="font-semibold text-black">Tickets</span>
      </nav>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 lg:p-6 lg:py-10 px-2.5 py-10 border border-[#D9D9D9] rounded-20 max-w-4xl m-auto"
      >
        <h3 className="text-center !text-3xl">Submit Ticket</h3>
        <p className="text-center text-[#25252599]">
          Tell us how we can help! We’ll take a look and get back to you in
          Messages or by email.
        </p>

        <div className="w-full">
          <label className="font-semibold mb-2 block">
            Role <span className="text-red-500">*</span>
          </label>
          <select
            className="w-full border p-2 rounded-md border-[var(--color-border-gray)] text-[14px]"
            value={roleValue == undefined ? "" : roleValue}
            onChange={(e) => setValue("role", e.target.value)}
          >
            <option value="" disabled>
              Select role
            </option>
            <option value="seller">Seller</option>
            <option value="buyer">Buyer</option>
            <option value="user">User</option>
          </select>
          {errors.role && (
            <p className="text-red-500 text-sm">{errors?.role?.message}</p>
          )}
        </div>

        <PrimaryInput
          label="Username"
          inputId="username"
          disabled
          type="text"
          placeholder="Enter your username"
          required={true}
          error={errors.username?.message}
          {...register("username")}
        />

        <PrimaryInput
          label="Email"
          inputId="email"
          disabled
          type="email"
          placeholder="Enter your email address"
          required={true}
          error={errors.email?.message}
          {...register("email")}
        />

        <div className="relative w-full">
          <label className="font-semibold mb-2.5 block">
            Category<span className="text-red-500">*</span>
          </label>
          <div
            onClick={() => setOpenCategory(!openCategory)}
            className="flex items-center justify-between border border-[var(--color-border-gray)] rounded-6 p-2 cursor-pointer"
          >
            <span>{selectedCategory.label}</span>
            <span>
              <img src={DownArrow} alt="" />
            </span>
          </div>
          {openCategory && (
            <div className="absolute mt-1 w-full border border-[var(--color-border-gray)] rounded bg-white shadow-md z-10">
              {categoriesOption.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSelectedCategory(item);
                    setValue("category", item?.label);
                    setOpenCategory(false);
                  }}
                >
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold">
            Priority<span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-6">
            {priorityOptions.map((option) => (
              <label
                key={option.id}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  value={option.id}
                  {...register("priority")}
                  className="hidden"
                />
                <span className="w-5 h-5 flex items-center justify-center">
                  {watch("priority") === option.id ? (
                    <img src={FilledTick} alt="selected" className="w-5 h-5" />
                  ) : (
                    <img
                      src={BlankSquare}
                      alt="not selected"
                      className="w-5 h-5"
                    />
                  )}
                </span>
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          {errors.priority && (
            <p className="text-red-500 text-sm">{errors.priority.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="gallery-upload" className="block mb-2 font-semibold">
            Attach File <span className="text-red-500">*</span>
          </label>
          <input
            id="gallery-upload"
            type="file"
            multiple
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
                  className="w-20 h-20 object-cover rounded border"
                />
                <span
                  className="h-5 w-5 bg-red-500 text-white rounded-full flex items-center justify-center absolute -top-2 -right-2 cursor-pointer"
                  onClick={() => handleRemoveItem(i)}
                >
                  <RxCross2 size={16} />
                </span>
              </div>
            ))}
            {showImages.length < 10 && (
              <label
                htmlFor="gallery-upload"
                className="cursor-pointer text-center bg-[var(--color-bg-light-gray)] border-dashed border border-[#D5D7DA] w-full flex justify-center flex-col items-center py-6 rounded-12"
              >
                <img
                  src={GalleyUpload}
                  alt="Upload"
                  className="opacity-70 w-fit"
                />
                <p className="text-[#535862]">Click or drag and drop</p>
              </label>
            )}
          </div>
        </div>

        <PrimaryInput
          label="Subject"
          inputId="subject"
          type="text"
          placeholder="Enter subject"
          required={true}
          error={errors.subject?.message}
          {...register("subject")}
        />

        <div className="w-full">
          <label className="font-semibold mb-2 block">
            Description<span className="text-red-500">*</span>
          </label>

          <textarea
            placeholder="What happened? Include steps, dates, and error messages."
            className="w-full border p-2 py-5 rounded-16 border-[var(--color-border-gray)] resize-none placeholder:text-[14px]"
            {...register("message")}
          />
          {errors.message && (
            <p className="text-red-500 text-sm">{errors.message.message}</p>
          )}
        </div>

        <CommonButton
          label="Submit Ticket"
          left_icon={arrowright}
          type="submit"
          disabled={isLoading}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
      </form>
    </div>
  );
};

export default Tickets;
