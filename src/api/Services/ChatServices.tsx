import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const StartChat = async (data: any) => {
  try {
    const res = await axiosInstance.post("/chat", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetAllChatMembers = async () => {
  try {
    const res = await axiosInstance.get("/chat");
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetSingleMemberChat = async (id: number | string) => {
  try {
    const res = await axiosInstance.get(`/chat/messages/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const SendMessageText = async (formData: any) => {
  try {
    const res = await axiosInstance.post("/chat/message", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const ReadChatMessages = async (data: any) => {
  try {
    const res = await axiosInstance.post("/chat/read", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const GetFeedbackQueues = async () => {
  try {
    const res = await axiosInstance.get(`/queue`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const UpdateFeedbackQueues = async (id: any, data: any) => {
  try {
    const res = await axiosInstance.put(`/queue/${id}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
