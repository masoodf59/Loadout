import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  arrowright,
  BlankSquare,
  FilledTick,
  Google,
  SmsGrayIcon,
} from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import { useNavigate } from "react-router-dom";
import { ReactSVG } from "react-svg";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { toast } from "sonner";
import SignInSchema from "./SignInSchema";
import { login } from "@src/api/Services/AuthServices";
import { useEffect, useState } from "react";
import useUserStore from "@src/components/Store/UseAuthStore";
import { sidebarData } from "@src/shared/Sidebar/constant";

type LoginData = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

const Signin: React.FC = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<LoginData>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const navigate = useNavigate();
  const selectedRemember = watch("rememberMe");
  const [loading, setLoading] = useState(false);
  const { setUser, setToken } = useUserStore();

  const onSubmit = async (data?: LoginData) => {
    try {
      setLoading(true);
      const response = await login(data);
      const token = response?.payload?.accessToken;
      const user = response?.payload?.user;
      if (response?.payload?.otpVerified === false) {
        navigate(`/otp-verification/${user?.id}`);
        toast.error("Need to verify otp");
        return;
      }
      setToken(token);
      setUser(user);
      const filterAllowPermission = user?.permissions?.filter(
        (val: any) => val?.isAllow === true,
      );
      const filterData =
        user?.role?.name === "Admin"
          ? sidebarData
          : sidebarData.filter((item) =>
              filterAllowPermission?.some(
                (perm: any) =>
                  perm?.module?.toLowerCase() === item?.title?.toLowerCase(),
              ),
            );
      if (token && ["Admin", "Sub Admin"].includes(user?.role?.name)) {
        navigate(filterData[0]?.path || "/admin");
      } else if (token) {
        if (!user?.plan_id) {
          navigate("/", { state: { showPlanModal: true } });
        } else {
          navigate("/");
        }
      }
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message || "Something went wrong";
      toast.error(apiMessage);
      reset();
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigate("/verify-email");
  };

  const signupOnClick = () => {
    navigate("/signup");
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");

    if (urlParams && token) {
      setToken(token);
      navigate("/", { replace: true });
    } else {
      console.error("Token not found in URL");
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;

      if (e.key === "Enter") {
        handleSubmit(onSubmit)(); // ✅ correct way
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="container lg:pt-14 lg:pb-20 py-10 px-2.5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 lg:p-6 lg:py-10 px-2.5 py-10 border border-[#D9D9D9] rounded-20 max-w-[818px] m-auto"
      >
        <h3 className="text-center">Sign In</h3>
        <p className="text-center text-[#25252599] text-[14px]">
          Sign in to message sellers, save listings, and manage your account.
        </p>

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

        <div className="flex lg:flex-row flex-col justify-between gap-2 pb-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              {...register("rememberMe")}
              className="hidden"
            />
            <span className="w-5 h-5 flex items-center justify-center">
              {selectedRemember ? (
                <ReactSVG src={FilledTick} className="w-5 h-5" />
              ) : (
                <ReactSVG src={BlankSquare} className="w-5 h-5" />
              )}
            </span>
            <span>Remember me</span>
          </label>

          <CommonButton
            label="Forgot Password?"
            onClick={handleForgotPassword}
            type="button"
            buttonContainerStyle=" text-black font-medium !p-0"
          />
        </div>

        <CommonButton
          label={loading ? "Logging in..." : "Login Now"}
          left_icon={arrowright}
          type="submit"
          disabled={loading}
          buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)] "
        />

        <div className="flex lg:flex-row flex-col gap-1 justify-center">
          <p>Don’t have an account?</p>
          <CommonButton
            label="Register Now"
            onClick={signupOnClick}
            buttonContainerStyle="text-black font-semibold !p-0"
          />
        </div>

        <div className="flex items-center gap-4">
          <hr className="flex-grow border-t border-gray-300" />
          <p className="text-center text-[#25252599] whitespace-nowrap">
            Or sign in with
          </p>
          <hr className="flex-grow border-t border-gray-300" />
        </div>
        <div className="flex justify-center ">
          <a href="https://api.loadoutp2p.com/api/v1/auth/google">
            <CommonButton
              label="Continue with Google"
              left_icon={Google}
              type="button"
              buttonContainerStyle="text-black justify-center bg-[var(--color-bg-light-gray)] !py-1 !px-10 border border-[#25252526] "
            />
          </a>
        </div>
      </form>
    </div>
  );
};

export default Signin;
