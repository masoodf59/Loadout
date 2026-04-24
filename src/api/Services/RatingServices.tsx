import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const GiveRating = async (data: any) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axiosInstance.post("/rating/", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetRating = async (targetId: number | string) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axiosInstance.get("/rating/summary", {
      params: {
        rating_type: "profile",
        target_id: targetId,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetProfileInfo = async (id: number) => {
  try {
    const res = await axiosInstance.get(`/user/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
