import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Camera, DummyUser, UserIcon } from "@components/Global/Icon";
import CommonButton from "@components/Buttons/CommonButton";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import {
  GetProfileData,
  updateProfileData,
} from "@src/api/Services/MyProfileServices";
import { toast } from "sonner";
import useUserStore from "@src/components/Store/UseAuthStore";
import { getImage } from "@src/utils/GetImageUrl";
import { useNavigate } from "react-router-dom";

type UserData = {
  id: number;
  name: string;
  username: string;
  email: string;
  about_me: string;
  file: string;
  role_id: any;
};

const Account = () => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<UserData>();

  const { setUser, logout } = useUserStore();

  const getUser = useUserStore((state) => state.user);
  const userId = getUser?.id;
  const navigate = useNavigate();

  const profileInputRef = useRef<HTMLInputElement | null>(null);
  const profileImage = watch("file");
  const [profilePreview, setProfilePreview] = useState<string | null>(null);

  const fetchProfileData = async () => {
    try {
      if (!userId) return;
      const res = await GetProfileData(userId);
      if (res?.payload) {
        const p = res.payload;
        setValue("username", p.username || "");
        setValue("email", p.email || "");
        setValue("about_me", p.about_me || "");
        setValue("file", p.image || "");
      }
    } catch (error: any) {
      toast.error("Error fetching profile:", error);
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, [userId]);

  const onSubmit = async (data: UserData) => {
    try {
      const formData = new FormData();
      formData.append("username", data.username);
      formData.append("email", data.email);
      formData.append("about_me", data.about_me);

      if (profileInputRef.current?.files?.[0]) {
        formData.append("file", profileInputRef.current.files[0]);
      }

      const response = await updateProfileData(userId, formData);
      if (response?.success && response?.payload) {
        toast.success("Profile Updated Successfully ");

        const updatedUser = {
          id: response.payload.id,
          name: response.payload.name,
          username: response.payload.username,
          email: response.payload.email,
          role_id: response.payload.role_id,
          image: response.payload.image,
        };
        if (getUser?.email !== data.email) {
          logout();
          localStorage.clear();
          navigate("/");
          return;
        } else {
          setUser(updatedUser);
          setProfilePreview(null);
          fetchProfileData();
        }
      } else {
        toast.error("Failed to update profile ");
      }
    } catch (error) {
      toast.error("An error occurred while updating profile");
    }
  };
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePreview(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 p-6 lg:py-20 py-10 bg-[var(--color-bg-light-gray)] rounded-20"
      >
        <div>
          <div className="flex lg:flex-row flex-col justify-between lg:items-center gap-3 mb-7">
            <div className="relative flex items-center gap-4">
              <img
                src={
                  profilePreview
                    ? profilePreview
                    : getImage(profileImage, DummyUser)
                }
                alt="Profile"
                className="rounded-full w-24 h-24 object-cover border"
              />
              <div>
                <label className="block mb-2 font-medium">Profile Image</label>
              </div>
            </div>

            <input
              type="file"
              className="hidden"
              ref={profileInputRef}
              accept="image/*"
              onChange={handleProfileChange}
            />

            <CommonButton
              label="Upload Image"
              left_icon={Camera}
              onClick={() => profileInputRef.current?.click()}
              buttonContainerStyle="text-[#252525] font-semibold lg:justify-center border border-[#574E35] !py-2"
            />
          </div>
          <div className="grid lg:grid-cols-2 gap-4 mb-6">
            <PrimaryInput
              label="User Name"
              inputId="username"
              type="text"
              placeholder="Enter your username"
              icon={<img src={UserIcon} alt="" className="w-5 h-5" />}
              iconPosition="right"
              error={errors.username?.message}
              {...register("username", { required: "User Name is required" })}
            />

            <PrimaryInput
              label="Email Address"
              inputId="email"
              type="email"
              placeholder="Enter your email"
              icon={<img src={UserIcon} alt="" className="w-5 h-5" />}
              iconPosition="right"
              error={errors.email?.message}
              {...register("email")}
            />
          </div>
        </div>

        <CommonButton
          label="Save changes"
          type="submit"
          buttonContainerStyle="!px-16 text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
      </form>
    </div>
  );
};

export default Account;
