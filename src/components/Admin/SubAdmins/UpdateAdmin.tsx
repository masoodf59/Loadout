import CommonButton from "@src/components/Buttons/CommonButton";
import { useEffect, useState } from "react";
import { IoMdArrowBack } from "react-icons/io";
import { useForm } from "react-hook-form";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import {
  GetSingleAdminDetailApi,
  UpdateAdminApi,
} from "@src/api/Services/Admin/SubAdminServices";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateAdmin() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [allPermissions, setAllPermissions] = useState([]);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
    },
  });

  const FetchSingleAdminDetailData = async () => {
    try {
      const resp = await GetSingleAdminDetailApi(id);
      if (resp?.success) {
        setValue("username", resp?.payload?.username);
        setValue("email", resp?.payload?.email);
        setAllPermissions(resp?.payload?.permissions || []);
      }
    } catch (error) {
      throw error;
    }
  };

  const handlePermissionChange = (index: number) => {
    setAllPermissions((prevPermissions: any) =>
      prevPermissions.map((perm: any, i: number) =>
        i === index ? { ...perm, isAllow: !perm.isAllow } : perm
      )
    );
  };

  const onSubmit = async (data: any) => {
    try {
      const updatedPermissions = allPermissions?.map((val: any) => ({
        module: val?.module,
        isAllow: val?.isAllow,
      }));
      setLoading(true);
      const payload = {
        ...data,
        permissions: updatedPermissions,
      };

      const resp = await UpdateAdminApi(payload, id);
      if (resp.success) {
        setLoading(false);
        toast.success(resp?.message);
        navigate(-1);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      FetchSingleAdminDetailData();
    }
  }, [id]);

  return (
    <>
      <div className="flex gap-2 mb-5">
        <IoMdArrowBack
          size={25}
          className="cursor-pointer"
          onClick={() => navigate(-1)}
        />
        <h4>Update Sub Admin</h4>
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
              required={true}
              disabled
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
        </div>
        <div>
          <p className="text-lg font-medium my-3 text-gray-500">Permissions</p>
          <div className="flex flex-wrap gap-8">
            {allPermissions?.map((val: any, index: number) => {
              return (
                <>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={val?.isAllow == true}
                      className="scale-120 accent-blue-600 cursor-pointer"
                      onChange={() => handlePermissionChange(index)}
                    />
                    <p className="capitalize text-lg">{val?.module}</p>
                  </div>
                </>
              );
            })}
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
