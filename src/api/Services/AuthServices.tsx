import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";
import type { OtpVerificationData } from "@screens/OtpVerification/OtpVerification";
import type { ChangePasswordData } from "@src/screens/ChangePassword/ChangePassword";

export const login = async (data: any) => {
  try {
    const res = await axiosInstance.post("/auth/login", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const signUpMutation = async (data: any) => {
  try {
    const res = await axiosInstance.post("/auth/register", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const resetPassword = async (id: string, data: any) => {
  try {
    const res = await axiosInstance.post(`/auth/reset/${id}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const verifyEmail = async (data: any) => {
  try {
    const res = await axiosInstance.post("/auth/forgot", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const verifyOtp = async (id: string, data: OtpVerificationData) => {
  try {
    const res = await axiosInstance.post(`/auth/verify/${id}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const verifyUpdateEmailOtp = async (
  token: any,
  data: OtpVerificationData,
) => {
  try {
    const res = await axiosInstance.post(`/user/verify-email-update`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const resendOtp = async (id: string) => {
  try {
    // 🔥 Fix: query string sahi banaya
    const res = await axiosInstance.get(`/auth/resendOTP/${id}?type=reset`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const changePassword = async (
  id: number | string,
  data: ChangePasswordData,
) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axiosInstance.post(`/auth/reset/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const UserPlanInfo = async () => {
  try {
    const res = await axiosInstance.get(`/auth/me`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const LoginWithGoogle = async () => {
  try {
    const res = await axiosInstance.get(`/auth/google`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
