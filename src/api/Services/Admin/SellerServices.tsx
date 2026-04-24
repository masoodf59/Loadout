import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetSellers = async ({
  search = "",
  page = 1,
  limit = 10,
  status = "",
  date = "",
}) => {
  const res = await axiosInstance.get("/user/seller", {
    params: {
      search,
      page,
      limit,
      status,
      date,
    },
  });
  return res?.data;
};
export const GetAllUsers = async ({
  search = "",
  page = 1,
  limit = 10,
  status = "",
  sort = "username:asc",
}) => {
  const res = await axiosInstance.get("/user", {
    params: {
      search,
      page,
      limit,
      status,
      sort,
    },
  });
  return res?.data;
};

export const GetByIdSeller = async ({
  sellerId,
}: {
  sellerId: number | string;
}) => {
  const res = await axiosInstance.get(`/user/${sellerId}`);
  return res?.data;
};

export const GetProductBySeller = async ({
  sellerId,
  status,
  page = 1,
  limit = 10,
}: {
  sellerId: number | string;
  status?: string;
  page: number;
  limit: number;
}) => {
  const res = await axiosInstance.get(`/product/user/${sellerId}`, {
    params: status ? { status } : {},
  });
  return res?.data;
};
