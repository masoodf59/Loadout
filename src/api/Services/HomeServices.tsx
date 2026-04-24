import axiosInstance from "../Api/AxiosInstance/AxiosInstance";


export const GetFeatureProducts = async () => {
  try {
    const res = await axiosInstance.get(`/product`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
