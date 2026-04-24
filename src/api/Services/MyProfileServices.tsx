import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export interface ChangePasswordData {
  oldPassword: string;
  newPassword: string;
}

export const changeProfilePassword = async (data: any) => {
  try {
    const res = await axiosInstance.put("/user/password", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const updateProfileData = async (userId: any, data: FormData) => {
  try {
    const res = await axiosInstance.put(`/user/${userId}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const GetProfileData = async (userId: any) => {
  try {
    const res = await axiosInstance.get(`/user/${userId}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};
export const GetAnalyticsStatData = async () => {
  try {
    const res = await axiosInstance.get(`/product/analytics-stats`);
    return res.data;
  } catch (error) {
    throw error;
  }
};
export const GetAnalyticsListing = async () => {
  try {
    const res = await axiosInstance.get(`/product/analytics`);
    return res.data;
  } catch (error) {
    throw error;
  }
};
export const UserProductGraph = async (filter: string) => {
  try {
    const res = await axiosInstance.get(`/product/graph?filter=${filter}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};
export const UserProductStatsGraph = async (filter: string) => {
  try {
    const res = await axiosInstance.get(
      `/product/stats-graph?filter=${filter}`
    );
    return res.data;
  } catch (error) {
    throw error;
  }
};
export const GetSellerPostData = async (userId: any, filterValue: any) => {
  try {
    const res = await axiosInstance.get(
      `/product/user/${userId}?filter=${filterValue}`
    );
    return res.data;
  } catch (error) {
    throw error;
  }
};
