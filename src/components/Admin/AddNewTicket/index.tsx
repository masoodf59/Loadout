import { RiAttachment2 } from "react-icons/ri";
import Select from "../Select";
import InputField from "../InputField";
import TextareaField from "../TextAreaField";
import CommonButton from "@components/Buttons/CommonButton";
import { toast } from "sonner";
import { fetchCategories } from "@src/api/Services/PostProduct";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type z from "zod";
import { useEffect, useRef, useState } from "react";
import { AddNewTicketSchema } from "./AddNewTicketSchema";
import { CreateTicket } from "@src/api/Services/TickerServices";

interface CloseProp {
  onClose: () => void;
}
type UserData = z.infer<typeof AddNewTicketSchema>;

const priorityData: { label: string; value: "high" | "low" | "normal" }[] = [
  { label: "High", value: "high" },
  { label: "Normal", value: "normal" },
  { label: "Low", value: "low" },
];


const AddNewTicket: React.FC<CloseProp> = ({ onClose }) => {
  const navigate = useNavigate();
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [categoriesData, setCategoriesData] = useState<any[]>([]);

  const {
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<UserData>({
    resolver: zodResolver(AddNewTicketSchema),
    defaultValues: {
      category_id: "",
      subject: "",
      message: "",
      priority: "normal",
      file: undefined,
    },
  });

  const priorities = ["high", "normal", "low"] as const;
  type Priority = typeof priorities[number];

  function isPriority(value: string): value is Priority {
    return priorities.includes(value as Priority);
  }

  const [loading, setLoading] = useState(false);
  const onSubmit = async (data: UserData) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("category", data.category_id || "");
      formData.append("subject", data.subject || "");
      formData.append("message", data.message || "");
      formData.append("priority", data.priority || "normal");
      if (data.file) formData.append("file", data.file);

      const response = await CreateTicket(formData);
      if (response) {
        toast.success("Ticket submitted successfully");
        navigate("/admin/tickets");
        onClose();
      }

      reset();
      if (galleryInputRef.current) {
        galleryInputRef.current.value = "";
      }
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message || "Error while submitting";
      toast.error(apiMessage);
    } finally {
      setLoading(false);
    }
  };

  const getCategoriesOptions = async () => {
    try {
      const res = await fetchCategories();
      const result = res?.payload?.records?.map((val: any) => ({
        id: val?.id,
        label: val?.name,
      }));
      setCategoriesData(result || []);
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    getCategoriesOptions();
  }, []);

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col  items-start">
          {/* Category */}
          <Select
            label="Category"
            id="category_id"
            defaultOpt="Select a Category"
            options={categoriesData}
            onChange={(e) =>
              setValue("category_id", e.target.value, { shouldValidate: true })
            }
          />
          {errors.category_id && (
            <p className="text-red-500 text-sm mb-2">
              {errors.category_id.message}
            </p>
          )}

          {/* Subject */}
          <InputField
            id="subject"
            label="Subject"
            placeholder="Main reason for this ticket"
            onChange={(e) =>
              setValue("subject", e.target.value, { shouldValidate: true })
            }
          />
          {errors.subject && (
            <p className="text-red-500 text-sm mb-2">
              {errors.subject.message}
            </p>
          )}
        </div>

        {/* Message */}
        <TextareaField
          id="message"
          label="Description"
          placeholder="Provide detailed information about your issue"
          onChange={(e) =>
            setValue("message", e.target.value, { shouldValidate: true })
          }
        />
        {errors.message && (
          <p className="text-red-500 text-sm mb-2">{errors.message.message}</p>
        )}

        {/* Priority */}
        <Select
          label="Choose priority"
          defaultOpt="Normal"
          options={priorityData}
          onChange={(e) => {
            const value = e.target.value;
            if (isPriority(value)) {
              setValue("priority", value, { shouldValidate: true });
            }
          }}
        />
        {errors.priority && (
          <p className="text-red-500 text-sm mt-1">{errors.priority.message}</p>
        )}

        {/* File Upload */}
        <div className="mb-3 flex flex-col">
          <label
            htmlFor="file"
            className="text-sm font-medium text-[#414651] mb-1"
          >
            Attachment (optional)
          </label>
          <div className="flex items-center gap-2 mb-3">
            <label
              htmlFor="fileUpload"
              className="px-4 py-2 border border-[#DEDEDE] rounded-10 cursor-pointer flex items-center gap-2 text-[#494949] text-sm font-normal"
            >
              Choose File <RiAttachment2 size={16} color="#717680" />
            </label>
            <span className="text-sm text-gray-500" id="file-chosen">
              No file chosen
            </span>
            <input
              ref={galleryInputRef}
              type="file"
              id="fileUpload"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("file", file, { shouldValidate: true });
                  const chosenEl = document.getElementById("file-chosen");
                  if (chosenEl) chosenEl.textContent = file.name;
                }
              }}
            />
          </div>
          {errors.file && (
            <p className="text-red-500 text-sm mt-1">{errors.file.message}</p>
          )}
        </div>
        <div className="flex gap-2 md:flex-nowrap flex-wrap">
          <CommonButton
            label="Cancel"
            buttonContainerStyle="bg-white border border-[#25252533] h-[48px]"
            buttonTextStyle="text-sm font-bold"
            onClick={onClose}
            type="button"
          />
          <CommonButton
            label="Submit Ticket Now"
            type="submit"
            disabled={loading}
            buttonContainerStyle="bg-[#FDC700] h-[48px]"
            buttonTextStyle="text-sm font-bold"
          />
        </div>
      </form>
    </div>
  );
};

export default AddNewTicket;
