import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HideIcon } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { SecuritySchema } from "./MyProfileSchema";
import type { z } from "zod";
import { changeProfilePassword } from "@src/api/Services/MyProfileServices";
import { toast } from "sonner";

export type SecurityFormData = z.infer<typeof SecuritySchema>;

const Security = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SecurityFormData>({
    resolver: zodResolver(SecuritySchema),
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onSubmit = async (data: SecurityFormData) => {
    try {
      const payload = {
        oldPassword: data.currentPassword,
        newPassword: data.newPassword,
      };
      const response = await changeProfilePassword(payload);
      if (response.success == true) {
        toast.success("Password Updated Successfully");
        reset();
      }
    } catch (error) {}
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 p-6 py-20 bg-[var(--color-bg-light-gray)] rounded-20"
      >
        <div className="grid lg:grid-cols-2 gap-4 mb-6">
          <PrimaryInput
            label="Current Password"
            inputId="oldPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your current password"
            icon={
              <img
                src={HideIcon}
                alt="toggle password"
                className="w-5 h-5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              />
            }
            iconPosition="right"
            error={errors.currentPassword?.message}
            {...register("currentPassword")}
          />

          <PrimaryInput
            label="New Password"
            inputId="newPassword"
            type={showNewPassword ? "text" : "password"}
            placeholder="Enter your new password"
            icon={
              <img
                src={HideIcon}
                alt="toggle password"
                className="w-5 h-5 cursor-pointer"
                onClick={() => setShowNewPassword(!showNewPassword)}
              />
            }
            iconPosition="right"
            error={errors.newPassword?.message}
            {...register("newPassword")}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mb-6">
          <PrimaryInput
            label="Confirm New Password"
            inputId="newPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your new password"
            icon={
              <img
                src={HideIcon}
                alt="toggle password"
                className="w-5 h-5 cursor-pointer"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            }
            iconPosition="right"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </div>

        <CommonButton
          label="Update Password"
          type="submit"
          buttonContainerStyle="!px-16 text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
      </form>
    </div>
  );
};

export default Security;
