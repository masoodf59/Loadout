import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const AddProfileComment = async (data: any) => {
  try {
    const res = await axiosInstance.post("/comment", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const UpdateProfileComment = async (id: number | string, data: any) => {
  try {
    const res = await axiosInstance.put(`/comment/${id}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const fetchAllComments = async (type: string, id: number | string) => {
  try {
    const res = await axiosInstance.get(
      `/comment?target_type=${type}&target_id=${id}`
    );
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const deleteComment = async (id: number) => {
  try {
    const res = await axiosInstance.delete(`/comment/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
