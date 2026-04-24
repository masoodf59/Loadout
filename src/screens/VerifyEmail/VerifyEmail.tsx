import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { arrowright, SmsGrayIcon } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import VerifyEmailSchema from "./VerifyEmailSchema";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { verifyEmail } from "@src/api/Services/AuthServices";

type VerifyEmailData = z.infer<typeof VerifyEmailSchema>;

const VerifyEmail: React.FC = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyEmailData>({
    resolver: zodResolver(VerifyEmailSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: VerifyEmailData) => {
    try {
      const response = await verifyEmail(data);
      if (response?.success == true) {
        const verifyId = response?.payload?.id;
        toast("Verification link sent", response.data);
        navigate(`/otp-verification/${verifyId}`, {
          state: "verifyEmail",
        });
      }
    } catch (error: any) {
      const apiMessage = error?.message || "Something went wrong";
      toast.error(apiMessage);
    }
  };

  return (
    <div className="container lg:pt-14 lg:pb-20 py-10 px-2.5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 lg:p-6 lg:py-10 px-2.5 py-10 border border-[#D9D9D9] rounded-20 max-w-3xl m-auto"
      >
        <h3 className="text-center">Verify Your Email</h3>
        <p className="text-center text-[#25252599] text-[14px]">
          Check your inbox. We'll send a one time password to your email.
        </p>

        <div className="w-full relative">
          <PrimaryInput
            label="Email Address"
            inputId="email"
            type="email"
            icon={<img src={SmsGrayIcon} alt="email" className="w-5 h-5" />}
            iconPosition="right"
            placeholder="Enter your email address"
            required={true}
            error={errors.email?.message}
            {...register("email", { required: "Email is required" })}
          />
        </div>

        <CommonButton
          label={isSubmitting ? "Sending..." : "Verify Email"}
          left_icon={arrowright}
          type="submit"
          disabled={isSubmitting}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />

        <div className="flex lg:flex-row flex-col gap-1 justify-center">
          <p>Didn’t get the link?</p>
          <CommonButton
            label="Resend Link"
            // onClick={handleSubmit(onSubmit)}

            buttonContainerStyle="text-black font-semibold !p-0"
          />
        </div>
      </form>
    </div>
  );
};

export default VerifyEmail;
