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
import {
  getLinkedBankAccounts,
  deleteBankAccount,
} from "@src/api/Services/PlaidServices";
import PlaidConnect from "@src/components/PlaidConnect";
import { Trash2 } from "lucide-react";
import { IoClose } from "react-icons/io5";

type UserData = {
  id: number;
  name: string;
  username: string;
  email: string;
  about_me?: string;
  file: string;
  role_id: any;
  zipcode?: any;
};

const Account = () => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<UserData>();
  const profileImage = watch("file");
  const [loadingBanks, setLoadingBanks] = useState(false);
  const { setUser, user } = useUserStore();
  const getUser = useUserStore((state) => state.user);
  const [linkedBankAccounts, setLinkedBankAccounts] = useState<any[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const fetchLinkedBankAccounts = async () => {
    try {
      setLoadingBanks(true);
      const response = await getLinkedBankAccounts();
      setLinkedBankAccounts(response?.accounts || []);
      if (response?.accounts?.length === 0) {
        toast.info("Please connect a bank account first");
      }
    } catch (error: any) {
      toast.error("Failed to fetch linked accounts");
    } finally {
      setLoadingBanks(false);
    }
  };

  useEffect(() => {
    fetchLinkedBankAccounts();
  }, []);

  const userId = getUser?.id;
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const profileInputRef = useRef<HTMLInputElement | null>(null);

  const fetchProfileData = async () => {
    try {
      const res = await GetProfileData(userId);
      if (res?.payload) {
        setValue("username", res?.payload?.username || "");
        setValue("email", res?.payload?.email || "");
        setValue("about_me", res?.payload?.about_me || "");
        setValue("file", res?.payload?.image || "");
        setValue("zipcode", res?.payload?.zip_code || "");
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  const onSubmit = async (data: UserData) => {
    try {
      const formData = new FormData();
      formData.append("username", data.username);
      formData.append("email", data.email);
      if (data.about_me && data.about_me.trim() !== "") {
        formData.append("about_me", data.about_me);
      }
      formData.append("zip_code", data.zipcode);

      if (profileInputRef.current?.files?.[0]) {
        formData.append("file", profileInputRef.current.files[0]);
      }

      const response = await updateProfileData(userId, formData);
      if (response.success) {
        setProfilePreview(null);
        toast.success("Profile Updated Successfully");
        const userData = {
          id: response?.payload?.id,
          name: response?.payload?.name,
          username: response?.payload?.username,
          email: response?.payload?.email,
          role_id: response?.payload?.role_id,
          image: response?.payload?.image,
          zipcode: response?.payload?.zip_code,
        };
        setUser(userData);
        fetchProfileData();
      }
    } catch (error) {
      toast.error("Failed to update profile");
      throw error;
    }
  };

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePreview(URL.createObjectURL(file));
    }
  };

  const handleDeleteBank = async (id: number) => {
    try {
      await deleteBankAccount(id);
      toast.success("Bank account deleted successfully");
      setDeleteConfirm(null);
      fetchLinkedBankAccounts();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Failed to delete bank account";
      toast.error(errorMessage);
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
              {profilePreview ? (
                <img
                  src={profilePreview}
                  alt="Profile Preview"
                  className="rounded-full w-24 h-24 object-cover border"
                />
              ) : (
                <img
                  src={getImage(profileImage, DummyUser)}
                  alt="Profile"
                  className="rounded-full w-24 h-24 object-cover border"
                />
              )}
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
              disabled={
                user?.green_subscriptions[0]?.plan?.name ===
                  "Buyer/Casual Seller" || !user?.green_subscriptions
                  ? true
                  : false
              }
              left_icon={Camera}
              onClick={() => profileInputRef.current?.click()}
              buttonContainerStyle="text-[#252525] font-semibold lg:justify-center border border-[#574E35] !py-2"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-4 mb-6">
            <PrimaryInput
              label="User Name"
              inputId="username"
              type="text"
              disabled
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
              disabled
              {...register("email")}
            />
            <PrimaryInput
              label="ZipCode"
              inputId="zipcode"
              type="number"
              placeholder="Enter your zipcode"
              icon={<img src={UserIcon} alt="" className="w-5 h-5" />}
              iconPosition="right"
              {...register("zipcode")}
            />
          </div>

          <div className="w-full">
            <PrimaryInput
              label="About Me"
              inputId="about_me"
              type="textarea"
              disabled={
                user?.green_subscriptions[0]?.plan?.name ==
                "Buyer/Casual Seller"
                  ? true
                  : false
              }
              placeholder="Write something about yourself..."
              icon={<img src={UserIcon} alt="" className="w-5 h-5" />}
              iconPosition="right"
              {...register("about_me")}
            />
          </div>
        </div>

        <CommonButton
          label="Save changes"
          type="submit"
          buttonContainerStyle="!px-16 text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
        />
      </form>
      <div className="mt-4 p-4 border border-gray-200 rounded-lg">
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-3">
            Your Linked Bank Accounts
          </p>

          {loadingBanks ? (
            <p className="text-gray-500">Loading accounts...</p>
          ) : linkedBankAccounts.length > 0 ? (
            <div className="space-y-2 mb-4">
              {linkedBankAccounts.map((bank: any) => (
                <div
                  key={bank.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="ml-3">
                    <p className="font-medium text-gray-800">
                      {bank.account_name} (**** {bank.account_mask})
                    </p>
                    {bank.is_default && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        Default
                      </span>
                    )}
                  </div>

                  {bank?.is_default !== true && (
                    <button
                      onClick={() => setDeleteConfirm(bank.id)}
                      className="text-red-500 cursor-pointer hover:text-red-700 p-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 mb-4">No bank accounts linked yet</p>
          )}

          <div className="border-t pt-4">
            <p className="text-sm text-gray-600 mb-2">
              {linkedBankAccounts.length > 0
                ? "Add another bank account:"
                : "Connect your bank account to continue:"}
            </p>
            <PlaidConnect onAccountLinked={fetchLinkedBankAccounts} />
          </div>
        </div>
      </div>

      {deleteConfirm && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
          onClick={() => setDeleteConfirm(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl relative w-full max-w-md transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with close button */}
            <div className="flex justify-end p-4 pb-0">
              <button
                className="cursor-pointer bg-red-500 p-2 text-white hover:bg-red-600 hover:text-white rounded transition-colors"
                onClick={() => setDeleteConfirm(null)}
              >
                <IoClose size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 pb-6 pt-2">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="bg-red-100 rounded-full p-4">
                  <svg
                    className="w-8 h-8 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
              </div>

              {/* Title */}
              <h4 className="text-xl font-semibold text-gray-900 text-center mb-3">
                Delete Bank Account
              </h4>

              {/* Message */}
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                Are you sure you want to delete this bank account? This action
                cannot be undone.
              </p>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2.5 cursor-pointer border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteBank(deleteConfirm)}
                  className="flex-1 px-4 py-2.5 cursor-pointer bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors shadow-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Account;
