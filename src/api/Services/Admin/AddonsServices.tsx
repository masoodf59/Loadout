import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const getAddons = async () => {
  try {
    const res = await axiosInstance.get("/addons/");
    return res?.data;
  } catch (error) {
    throw error;
  }
};
