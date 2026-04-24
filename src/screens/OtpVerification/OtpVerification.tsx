import { useForm } from "react-hook-form";
import { arrowright, SmsGrayIcon } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { toast } from "sonner";
import type z from "zod";
import type OtpVerificationSchema from "./OtpVerificationSchema";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import {
  resendOtp,
  verifyOtp,
  verifyUpdateEmailOtp,
} from "@src/api/Services/AuthServices";

export type OtpVerificationData = z.infer<typeof OtpVerificationSchema>;

const OtpVerification: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpVerificationData>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { state } = useLocation();
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");

  const onSubmit = async (data: OtpVerificationData) => {
    try {
      if (token) {
        const resp = await verifyUpdateEmailOtp(token, data);
        if (resp) {
          toast.success(resp?.message || "Otp verify successfully");
          navigate("/signin");
          return;
        }
      }
      const response = await verifyOtp(id!, data);
      const verifyId = response?.payload?.id;

      const resetToken = response?.payload?.resetToken;
      localStorage.setItem("token", resetToken);
      toast.success("Otp Verify Successfully", response.data);
      if (state === "verifyEmail") {
        navigate(`/change-password/${verifyId}`);
      } else {
        navigate("/signin");
      }
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message || "Something went wrong";
      toast.error(apiMessage);
    }
  };

  const handleResendOtp = async () => {
    try {
      await resendOtp(id!);
      toast.success("OTP has been resent to your email");
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message || "Failed to resend OTP";
      toast.error(apiMessage);
    }
  };

  return (
    <div className="container lg:pt-14 lg:pb-20 py-10 px-2.5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 lg:p-6 lg:py-10 px-2.5 py-10 border border-[#D9D9D9] rounded-20 max-w-[818px] m-auto"
      >
        <h3 className="text-center">OTP Verification</h3>
        <p className="text-center text-[#25252599] text-[16px]">
          Enter the code we sent to your email
        </p>

        <div className="w-full">
          <PrimaryInput
            label="Enter your Otp"
            inputId="otp"
            type="number"
            icon={<img src={SmsGrayIcon} alt="otp" className="w-5 h-5" />}
            iconPosition="right"
            placeholder="Enter your OTP"
            required={true}
            error={errors.otp?.message}
            {...register("otp", { required: "OTP is required" })}
          />
        </div>

        <CommonButton
          label="Submit Code"
          left_icon={arrowright}
          type="submit"
          disabled={isSubmitting}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
        {token ? (
          ""
        ) : (
          <CommonButton
            label="Resend Otp"
            left_icon={arrowright}
            type="button"
            onClick={handleResendOtp}
            buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
          />
        )}
      </form>
    </div>
  );
};

export default OtpVerification;
