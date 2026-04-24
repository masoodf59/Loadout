import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetSubAdminsList = async ({ page = 1, limit = 10 }) => {
  const res = await axiosInstance.get(`/subadmin`, { params: { page, limit } });
  return res?.data;
};
export const AddAdminApi = async (data: any) => {
  const res = await axiosInstance.post(`/subadmin`, data);
  return res?.data;
};
export const UpdateAdminApi = async (data: any, id: any) => {
  const res = await axiosInstance.put(`/subadmin/${id}`, data);
  return res?.data;
};
export const DeleteSubAdminApi = async (id: any) => {
  const res = await axiosInstance.delete(`/user/${id}`);
  return res?.data;
};
export const GetSingleAdminDetailApi = async (id: any) => {
  const res = await axiosInstance.get(`/subadmin/${id}`);
  return res?.data;
};
