import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { arrowright, SmsGrayIcon } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { toast } from "sonner";
import { ReportProduct } from "@src/api/Services/ReportServices";
import z from "zod";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const BlockUserSchema = z.object({
  reason: z.string().min(1, "Reason is required"),
  description: z.string().min(1, "Description is required"),
});

type ReportData = z.infer<typeof BlockUserSchema>;

const ReportUserForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReportData>({
    resolver: zodResolver(BlockUserSchema),
    defaultValues: {
      reason: "",
      description: "",
    },
  });

  const { state } = useLocation();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: ReportData) => {
    try {
      setLoading(true);
      const payload = {
        reason: data?.reason,
        description: data?.description,
        block_user: false,
        target_id: state,
        target_type: "product",
      };

      const res = await ReportProduct(payload);
      if (res?.success) {
        toast.success("Report submitted successfully");
        reset();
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
        <p className="text-center lg:text-4xl md:text-3xl text-3xl font-bold">
          Report User
        </p>
        <p className="text-center text-[#25252599] text-[14px]">
          Provide a reason and description, and choose whether to block the
          user.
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

export default ReportUserForm;
