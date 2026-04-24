import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const fetchNotifications = async () => {
  try {
    const res = await axiosInstance.get("/notification");
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const SingleReadNotification = async (id: any) => {
  try {
    const res = await axiosInstance.put(`/notification/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const AllNotificationRead = async (data: any) => {
  try {
    const res = await axiosInstance.put(`/notification`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
