import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const GetMineProducts = async (filter: string) => {
  try {
    const res = await axiosInstance.get(`/product/mine?filter=${filter}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetMyStats = async () => {
  try {
    const res = await axiosInstance.get(`/product/my-Stats`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetMineProductDetail = async (id: string) => {
  try {
    const res = await axiosInstance.get(`/product/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetAllProducts = async ({
  minPrice,
  maxPrice,
  categoryId,
  sellerRating,
  currentPage,
  zipCode,
  isFeatured,
  lat,
  lng,
  distance,
  search,
  sort,
}: any) => {
  try {
    let url = `/product?minPrice=${minPrice}&maxPrice=${maxPrice}&categoryId=${categoryId}&minSellerRating=${sellerRating}&zipCode=${zipCode}&filter=${isFeatured}&page=${currentPage}&sort=${sort}`;

    if (search) {
      url += `&search=${encodeURIComponent(search)}`;
    }

    if (lat && lng && distance) {
      url += `&lat=${lat}&lng=${lng}&distance=${distance}`;
    }

    const res = await axiosInstance.get(url);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const ToggleProduct = async (data: any) => {
  try {
    const res = await axiosInstance.post("/product/toggle", data, {});
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const UpdateMineProduct = async (id: string | number, payload: any) => {
  try {
    const res = await axiosInstance.put(`/product/${id}`, payload);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const ViewProduct = async (payload: any) => {
  try {
    const res = await axiosInstance.post(`/product/view`, payload);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const DeleteMineProduct = async (id: string | null) => {
  try {
    const res = await axiosInstance.delete(`/product/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const GetAllUsers = async () => {
  try {
    const res = await axiosInstance.get(`/user`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetMessagedUsers = async (id: any) => {
  try {
    const res = await axiosInstance.get(
      `/chat/messaged-users?product_id=${Number(id)}`,
    );
    return res?.data;
  } catch (error) {
    throw error;
  }
};
