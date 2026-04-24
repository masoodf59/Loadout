import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetDashboardSupport = async ({ status = "" }) => {
  const res = await axiosInstance.get("/support?limit=5&sort=created_at:desc", {
    params: {
      status,
    },
  });
  return res?.data;
};

export const GetDashboardSellers = async ({ search = "", status = "" }) => {
  const res = await axiosInstance.get("/user?limit=5&sort=created_at:desc", {
    params: {
      search,
      status,
    },
  });
  return res?.data;
};
export const GetDashboardSellersData = async (data: any) => {
  const res = await axiosInstance.get(`/admin/graph?timespan=${data}`);
  return res?.data;
};
export const GetDashboardProductData = async () => {
  const res = await axiosInstance.get(`/admin/pie-chart`);
  return res?.data;
};
export const GetDashboardCardsData = async () => {
  const res = await axiosInstance.get(`/admin/dashboard`);
  return res?.data;
};
