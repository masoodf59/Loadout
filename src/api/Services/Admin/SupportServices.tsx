import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetSupport = async ({
  search = "",
  page = 1,
  limit = 10,
  status = "",
}) => {
  const res = await axiosInstance.get("/support", {
    params: {
      search,
      page,
      limit,
      status,
    },
  });
  return res?.data;
};
