import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetReports = async ({
  search = "",
  page = 1,
  limit = 10,
  date = "",
  type=""
}) => {
  const res = await axiosInstance.get("/report", {
    params: {
      search,
      page,
      limit,
      date,
      type
    },
  });
  return res?.data;
};
