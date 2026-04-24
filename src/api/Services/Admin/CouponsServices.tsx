//
import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const AddCouponsApi = async (data: unknown) => {
  try {
    const res = await axiosInstance.post("/plan/discount", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const UpdateCouponApi = async (id: any, data: unknown) => {
  try {
    const res = await axiosInstance.put(`/plan/discount/${id}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const DeleteCouponApi = async (id: any) => {
  try {
    const res = await axiosInstance.delete(`/plan/discount/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const GetAllCoupnsList = async () => {
  const res = await axiosInstance.get("/plan/discount");
  return res?.data;
};
export const GetSingleCouponDetail = async (id: any) => {
  const res = await axiosInstance.get(`/plan/discount/${id}`);
  return res?.data;
};
