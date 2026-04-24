import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const CreateTicket = async (data: any) => {
  try {
    const res = await axiosInstance.post("/support", data, {
      headers: {
        "Content-Type": "Multipart/Form-Data",
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const UpdateTicketStatus = async (id: any, data: any) => {
  try {
    const res = await axiosInstance.put(`/support/${id}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetTicketDetail = async (id: any) => {
  try {
    const res = await axiosInstance.get(`/support/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
