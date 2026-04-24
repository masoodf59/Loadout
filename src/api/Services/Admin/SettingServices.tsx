import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const updateProfile = async (data:any) => {
  try {
    const getUser = JSON.parse(localStorage.getItem("auth-storage") || "{}");
    if (!getUser?.state?.user?.id) {
      throw new Error("User ID not found in localStorage");
    }
    const res = await axiosInstance.put(
      `/user/${getUser?.state?.user?.id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const updatePassword = async (data:any) => {
  const res = await axiosInstance.put("/user/password", data);
  return res.data;
};
