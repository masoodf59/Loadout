import React, { useState } from "react";
import { IoMailOutline } from "react-icons/io5";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import Logo from "@src/assets/Admin/Icons/logo.svg";
import InputField from "../InputField";
import { toast } from "sonner";
import { Adminlogin } from "@src/api/Services/Admin/AdimAuthServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import CommonButton from "@src/components/Buttons/CommonButton";
type LoginData = {
  email: string;
  password: string;
};
const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { setUser, setToken } = useUserStore();

  const zodSchema = z.object({
    email: z
      .string()
      .nonempty("Email is required.")
      .email("Please enter valid email address."),
    password: z
      .string()
      .nonempty("Password is required")
      .min(6, "Password must be at least 8 characters long"),
  });

  const { handleSubmit, formState, control, reset } = useForm<LoginData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(zodSchema),
  });

  const onSubmit = async (data: LoginData) => {
    try {
      setLoading(true);
      const response = await Adminlogin(data);
      const token = response?.payload?.accessToken;
      const user = response?.payload?.user;
      if (user?.role_id == 1) {
        setToken(token);
        setUser(user);
        navigate("/admin/dashboard");
      } else {
        return toast.error("Invalid credentials");
      }
    } catch (error) {
      const apiMessage =
        error?.response?.data?.message || "Something went wrong";
      toast.error(apiMessage);
      // reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col gap-8 items-center justify-center px-7 sm:px-20">
      <img src={Logo} alt="logo" className="w-[160px] h-[60px]" />
      <div className="bg-white p-4 md:p-8 rounded-xl w-full sm:max-w-[574px]">
        <h1 className="!text-lg md:!text-xl lg:!text-2xl font-black text-center mb-7">
          Login To Your Account
        </h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <div className="mb-2">
                <InputField
                  label="Email"
                  id="email"
                  type="email"
                  placeholder="Enter Email Address"
                  icon={IoMailOutline}
                  value={field.value}
                  onChange={field.onChange}
                  noMargin
                />
                {formState.errors.email && (
                  <span className="text-red-500 text-sm">
                    {formState.errors.email.message}
                  </span>
                )}
              </div>
            )}
          />
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <div className="mb-5">
                <InputField
                  label="Password"
                  id="password"
                  type="password"
                  placeholder="************"
                  value={field.value}
                  onChange={field.onChange}
                  noMargin
                />
                {formState.errors.password && (
                  <span className="text-red-500 text-sm">
                    {formState.errors.password.message}
                  </span>
                )}
              </div>
            )}
          />

          <CommonButton
            type="submit"
            label={loading ? "Logging in..." : "Login Now"}
            disabled={loading}
            buttonContainerStyle="!w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)] "
          />
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
