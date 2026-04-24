import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const UserWarn = async (id: any) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const res = await axiosInstance.post(`user/warning/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
