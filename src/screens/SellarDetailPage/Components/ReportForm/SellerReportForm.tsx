import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { arrowright, DownArrow, SmsGrayIcon } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { toast } from "sonner";
import { ReportProduct } from "@src/api/Services/ReportServices";
import z from "zod";
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const BlockUserSchema = z.object({
  reason: z.string().min(1, "Reason is required"),
  description: z.string().min(1, "Description is required"),
  block_user: z.boolean().refine((val) => val === true || val === false, {
    message: "Block user is required",
  }),
});

type ReportData = z.infer<typeof BlockUserSchema>;

const SellerReportForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ReportData>({
    resolver: zodResolver(BlockUserSchema),
    defaultValues: {
      reason: "",
      description: "",
      block_user: false,
    },
  });
  const navigate = useNavigate();
  const { state } = useLocation();
  const isBlock = watch("block_user");
  const [opens, setOpens] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: ReportData) => {
    try {
      setLoading(true);
      const payload = {
        reason: data?.reason,
        description: data?.description,
        block_user: data?.block_user,
        target_id: state,
        target_type: "seller",
      };

      const res = await ReportProduct(payload);
      if (res?.success) {
        toast.success("Report submitted successfully");
        reset();
        navigate(-2);
      }
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message || "Something went wrong";
      toast.error(apiMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container lg:pt-14 lg:pb-20 py-10 px-2.5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 lg:p-6 lg:py-10 px-2.5 py-10 border border-[#D9D9D9] rounded-20 max-w-[818px] m-auto"
      >
        <h3 className="text-center">Report Seller</h3>
        <p className="text-center text-[#25252599] text-[14px]">
          Provide a reason and description, and choose whether to block the
          seller.
        </p>

        <PrimaryInput
          label="Reason"
          inputId="reason"
          required={true}
          type="textarea"
          icon={<img src={SmsGrayIcon} alt="reason" className="w-5 h-5" />}
          iconPosition="right"
          placeholder="Enter reason"
          error={errors.reason?.message}
          {...register("reason")}
        />

        <PrimaryInput
          label="Description"
          inputId="description"
          required={true}
          type="textarea"
          placeholder="Enter description"
          error={errors.description?.message}
          {...register("description")}
        />

        <div className="relative w-full">
          <label className="font-semibold mb-2.5 block">
            Block User<span className="text-red-500">*</span>
          </label>
          <div
            onClick={() => setOpens(!opens)}
            className="flex items-center justify-between border border-[var(--color-border-gray)] rounded-6 p-2 cursor-pointer"
          >
            <span>{isBlock ? "Yes" : "No"}</span>
            <span>
              <img src={DownArrow} alt="toggle" />
            </span>
          </div>

          {opens && (
            <div className="absolute mt-1 w-full border border-[var(--color-border-gray)] rounded bg-white shadow-md z-10">
              <p
                className="p-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  setValue("block_user", true, { shouldValidate: true });
                  setOpens(false);
                }}
              >
                Yes
              </p>
              <p
                className="p-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  setValue("block_user", false, { shouldValidate: true });
                  setOpens(false);
                }}
              >
                No
              </p>
            </div>
          )}
          {errors.block_user && (
            <p className="text-red-500 text-sm mt-1">
              {errors.block_user.message}
            </p>
          )}
        </div>

        <CommonButton
          label={loading ? "Submitting..." : "Submit"}
          left_icon={arrowright}
          type="submit"
          disabled={loading}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)] "
        />
      </form>
    </div>
  );
};

export default SellerReportForm;
