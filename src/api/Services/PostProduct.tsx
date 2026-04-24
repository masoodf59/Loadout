import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const CreateProduct = async (data: any) => {
  try {
    const res = await axiosInstance.post("/product/bulk", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const fetchCategories = async () => {
  try {
    const res = await axiosInstance.get("/category");
    return res?.data;
  } catch (error) {
    throw error;
  }
};
