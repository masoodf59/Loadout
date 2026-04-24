import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const GetBlogs = async ({ sort }: any) => {
  try {
    const res = await axiosInstance.get(`/blog?sort=${sort}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const DeleteBlogs = async (id: any) => {
  try {
    const res = await axiosInstance.delete(`/blog/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const CreateBlog = async (formData: FormData) => {
  try {
    const response = await axiosInstance.post("/blog", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};

export const UpdateBlog = async (id: number, formData: FormData) => {
  try {
    const response = await axiosInstance.put(`/blog/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error;
  }
};
