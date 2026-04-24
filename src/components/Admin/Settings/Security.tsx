import { useState } from "react";
import InputField from "../InputField";
import CommonButton from "@components/Buttons/CommonButton";
import { toast } from "sonner";
import { updatePassword } from "@src/api/Services/Admin/SettingServices";
import z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const Security = () => {
  const [loading, setLoading] = useState(false);
  const zodSchema = z
    .object({
      oldPassword: z.string().min(1, "Current password is required"),
      newPassword: z
        .string()
        .min(8, "New password must be at least 8 characters"),
      confirmPassword: z.string().min(1, "Please confirm your password"),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    })
    .refine((data) => data.oldPassword !== data.newPassword, {
      message: "New password must be different from current password",
      path: ["newPassword"],
    });

  const { handleSubmit, formState, control, reset } = useForm({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    resolver: zodResolver(zodSchema),
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      // ✅ Only send required fields to backend
      const payload = {
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      };

      const response = await updatePassword(payload);

      if (response?.success) {
        toast.success("Password updated successfully");
        reset();
      } else {
        toast.error(response?.message || "Failed to update password");
      }
    } catch (error) {
      const apiMessage =
        error?.response?.data?.message || "Something went wrong";
      toast.error(apiMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
        <Controller
          name="oldPassword"
          control={control}
          render={({ field }) => (
            <div className="mb-2">
              <InputField
                label="Current Password"
                id="oldPassword"
                type="password"
                placeholder="************"
                noMargin
                asterik
                value={field.value}
                onChange={field.onChange}
              />
              {formState.errors.oldPassword && (
                <span className="text-red-500 text-sm">
                  {formState.errors.oldPassword.message}
                </span>
              )}
            </div>
          )}
        />
        <Controller
          name="newPassword"
          control={control}
          render={({ field }) => (
            <div className="mb-2">
              <InputField
                label="New Password"
                id="newPassword"
                type="password"
                placeholder="************"
                noMargin
                asterik
                value={field.value}
                onChange={field.onChange}
              />
              {formState.errors.newPassword && (
                <span className="text-red-500 text-sm">
                  {formState.errors.newPassword.message}
                </span>
              )}
            </div>
          )}
        />
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field }) => (
            <div className="mb-2">
              <InputField
                label="Confirm Password"
                id="confirmPassword"
                type="password"
                placeholder="************"
                noMargin
                asterik
                value={field.value}
                onChange={field.onChange}
              />
              {formState.errors.confirmPassword && (
                <span className="text-red-500 text-sm">
                  {formState.errors.confirmPassword.message}
                </span>
              )}
            </div>
          )}
        />
      </div>

      <CommonButton
        type="submit"
        label={loading ? "Updating..." : "Update Password"}
        buttonContainerStyle="w-fit bg-[#FDC700] text-black items-center font-semibold"
      />
    </form>
  );
};

export default Security;
