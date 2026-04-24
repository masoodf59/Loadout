import CommonButton from "@src/components/Buttons/CommonButton";
import { useState } from "react";
import { IoMdArrowBack } from "react-icons/io";
import { useForm } from "react-hook-form";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import { AddAdminApi } from "@src/api/Services/Admin/SubAdminServices";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function AddAdmin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const resp = await AddAdminApi(data);
      if (resp.success) {
        setLoading(false);
        toast.success(resp?.message);
        navigate(-1);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex gap-2 mb-5">
        <IoMdArrowBack
          size={25}
          className="cursor-pointer"
          onClick={() => navigate(-1)}
        />
        <h4>Add Sub Admin</h4>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500 font-medium">
              Username <span className="text-red-600">*</span>{" "}
            </p>
            <PrimaryInput
              inputId="username"
              type="text"
              placeholder="Username"
              autoComplete="off"
              required={true}
              error={errors?.username?.message}
              {...register("username", { required: "Username is required" })}
            />
          </div>
          <div>
            <p className="text-gray-500 font-medium">
              Email <span className="text-red-600">*</span>{" "}
            </p>
            <PrimaryInput
              inputId="email"
              type="email"
              placeholder="Enter email"
              autoComplete="off"
              required={true}
              error={errors?.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address",
                },
              })}
            />
          </div>
          <div>
            <p className="text-gray-500 font-medium">
              Password <span className="text-red-600">*</span>{" "}
            </p>
            <PrimaryInput
              inputId="password"
              type="password"
              showToggle={true}
              iconPosition="right"
              placeholder="********"
              required={true}
              error={errors?.password?.message}
              {...register("password", {
                required: "Password is required",
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).+$/,
                  message:
                    "Password must contain at least one uppercase letter and one special character",
                },
              })}
            />
          </div>
        </div>

        <div className="mt-3">
          <CommonButton
            label={"Submit"}
            type="submit"
            buttonContainerStyle="bg-[#FDC700] h-[48px]"
            buttonTextStyle="text-sm font-bold"
            disabled={loading}
          />
        </div>
      </form>
    </>
  );
}
