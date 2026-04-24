import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const GetAllCategories = async () => {
  try {
    const res = await axiosInstance.get(`/category`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};



