import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetProfile = async () => {
  const res = await axiosInstance.get(`/auth/me`);
  return res?.data;
};

export const updateUserStatusData = async (userId: any, data: any) => {
  try {
    const res = await axiosInstance.put(`/user/${userId}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
