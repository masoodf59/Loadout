import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const Adminlogin = async (data: unknown) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const res = await axiosInstance.post("/auth/login", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
