import { useForm } from "react-hook-form";
import { arrowright } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { zodResolver } from "@hookform/resolvers/zod";
import ChangePasswordSchema from "./ChangePasswordSchema";
import { changePassword } from "@src/api/Services/AuthServices";

export type ChangePasswordData = {
  password: string;
  confirmPassword: string;
};

const ChangePassword: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordData>({
    resolver: zodResolver(ChangePasswordSchema),
  });
  const navigate = useNavigate();
  const { id } = useParams<{ id: any }>();

  const onSubmit = async (data: ChangePasswordData) => {
    try {
      const response = await changePassword(id, data);
      toast.success("Password reset seccessfully", response.data);
      localStorage.removeItem("token");
      navigate(`/signin`);
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message || "Something went wrong";
      toast.error(apiMessage);
    }
  };

  return (
    <div className="container lg:pt-14 lg:pb-20 py-10 px-2.5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 lg:p-6 lg:py-10 px-2.5 py-10 border border-[#D9D9D9] rounded-20 max-w-[818px] m-auto"
      >
        <h3 className="text-center">Change Password</h3>
        <p className="text-center text-[#25252599] text-[14px]">
          Make a free buyer account to message sellers and save listings. You
          can add a seller plan later if you want to post items.
        </p>

        <div className="w-full relative">
          <PrimaryInput
            label="Password"
            inputId="password"
            type="password"
            iconPosition="right"
            showToggle={true}
            placeholder="Enter your Password"
            required={true}
            error={errors.password?.message}
            {...register("password", { required: "OTP is required" })}
          />
        </div>
        <div className="w-full relative">
          <PrimaryInput
            label="Confirm Password*"
            inputId="confirmPassword"
            type="password"
            showToggle={true}
            placeholder="Confirm your Password"
            required={true}
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </div>

        <CommonButton
          label="Change Password"
          left_icon={arrowright}
          type="submit"
          disabled={isSubmitting}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
      </form>
    </div>
  );
};

export default ChangePassword;
