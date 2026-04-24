import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  arrowright,
  BlankSquare,
  FacebookIcon,
  FilledTick,
  Google,
  SmsGrayIcon,
  UserGrayIcon,
} from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import { Link, useNavigate } from "react-router-dom";
import { ReactSVG } from "react-svg";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import SignUpSchema from "./SignUpSchema";
import { toast } from "sonner";
import { signUpMutation } from "@src/api/Services/AuthServices";

type UserData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  shippingTerm: string[];
  terms?: string[];
  role_id?: string;
};

const SignUp: React.FC = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<UserData>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      username: "",
      email: "",
      role_id: "2",
      password: "",
      shippingTerm: [],
    },
  });

  const onSubmit = async (data: UserData) => {
    try {
      const { confirmPassword, ...payload } = data;
      const finalData = { ...payload, role_id: 2 };
      const response = await signUpMutation(finalData);
      if (response?.success == true) {
        toast.success(response?.message);
        console.log(response, "fdkjgkfhljgfkljhfgklj");
        navigate(`/otp-verification/${response?.payload?.id}`);
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.errors?.map(
        (i: { message: string }) => i.message,
      );

      const apiMessage = errorMessage || "Something went wrong";
      toast.error(apiMessage);
    }
  };

  const selectedShipping = watch("shippingTerm");
  const termOptions = [
    { id: "shipping", label: "I am 18+ and physically in the U.S." },
    {
      id: "pickup",
      label:
        "I understand Loadout only connects buyers and sellers and is not a party to transactions.",
    },
    {
      id: "law",
      label:
        "I will follow all federal, state, and local laws; I understand certain transactions require an FFL transfer.",
    },
    {
      id: "terms",
      label:
        "I agree to the Terms of Service and Privacy Policy, including auto-renewal for any paid plan",
      link: {
        terms: "/termsofuse",
        privacy: "privacypolicy",
      },
    },
  ];

  const navigate = useNavigate();
  const handleOnClick = () => {
    navigate("/signin");
    window.scrollTo(0, 0);
  };

  return (
    <div className="container lg:pt-14 lg:pb-20 py-10 px-2.5">
      <div className="space-y-4 lg:p-6 lg:py-10 px-2.5 py-10 border border-[#D9D9D9] rounded-20 max-w-[818px] m-auto">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h3 className="text-center">Sign Up</h3>
          <p className="text-center text-[#25252599] text-[14px]">
            Create a free account as a buyer or casual seller. You can upgrade
            your plan anytime.
          </p>

          <PrimaryInput
            label="Username "
            inputId="username"
            importantText="(Username cannot be change)"
            type="text"
            icon={<img src={UserGrayIcon} alt="user" className="w-5 h-5" />}
            iconPosition="right"
            placeholder="Enter your username"
            required={true}
            error={errors.username?.message}
            {...register("username", {
              required: "Username is required",
              onChange: (e) => {
                e.target.value = e.target.value.replace(/\s/g, "");
              },
            })}
          />

          <PrimaryInput
            label="Email"
            inputId="email"
            type="email"
            icon={<img src={SmsGrayIcon} alt="email" className="w-5 h-5" />}
            iconPosition="right"
            placeholder="Enter your email address"
            required={true}
            error={errors.email?.message}
            {...register("email", { required: "Email is required" })}
          />

          <PrimaryInput
            label="Password"
            inputId="password"
            type="password"
            showToggle={true}
            iconPosition="right"
            placeholder="********"
            required={true}
            error={errors.password?.message}
            {...register("password", { required: "Password is required" })}
          />

          <PrimaryInput
            label="Confirm Password"
            inputId="confirmPassword"
            type="password"
            showToggle={true}
            iconPosition="right"
            placeholder="********"
            required={true}
            error={errors.confirmPassword?.message}
            {...register("confirmPassword", {
              required: "Confirm Password is required",
            })}
          />

          <div className="flex flex-col gap-2 pb-3">
            <div className="flex flex-col gap-6">
              {termOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    value={option.id}
                    {...register("shippingTerm", {
                      required: "Please select a shipping option",
                    })}
                    className="hidden"
                  />
                  <span className="w-5 h-5 flex items-center justify-center">
                    {selectedShipping?.includes(option.id) ? (
                      <ReactSVG src={FilledTick} className="lg:w-5 lg:h-5" />
                    ) : (
                      <ReactSVG src={BlankSquare} className="w-5 h-5" />
                    )}
                  </span>

                  {option.link ? (
                    <span>
                      I agree to the{" "}
                      <a
                        href={option.link.terms}
                        className="underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a
                        href={option.link.privacy}
                        className="underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy Policy
                      </a>
                      , including auto-renewal for any paid plan.
                    </span>
                  ) : (
                    <span>{option.label}</span>
                  )}
                </label>
              ))}
            </div>
            {errors.shippingTerm && (
              <p className="text-red-500 text-sm">
                {errors.shippingTerm.message}
              </p>
            )}
          </div>
          <CommonButton
            label="Sign Up"
            left_icon={arrowright}
            type="submit"
            disabled={isSubmitting}
            buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
          />
        </form>

        <div className="flex lg:flex-row flex-col gap-1 justify-center">
          <p>Already have an account?</p>
          <CommonButton
            label="Login Now"
            onClick={handleOnClick}
            type="button"
            buttonContainerStyle="text-black font-semibold !p-0"
          />
        </div>

        <div className="flex items-center gap-4">
          <hr className="flex-grow border-t border-gray-300" />
          <p className="text-center text-[#25252599] whitespace-nowrap">
            Or sign up with
          </p>
          <hr className="flex-grow border-t border-gray-300" />
        </div>

        <div className="flex lg:flex-row flex-col gap-2 justify-center">
          <a
            href="https://api.loadoutp2p.com/api/v1/auth/google"
            target="__blank"
          >
            <CommonButton
              label="Continue with Google"
              left_icon={Google}
              type="button"
              buttonContainerStyle="text-black justify-center bg-[var(--color-bg-light-gray)] !py-1 !px-10 border border-[#25252526]"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
