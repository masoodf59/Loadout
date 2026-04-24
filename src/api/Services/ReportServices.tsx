import axiosInstance from "../Api/AxiosInstance/AxiosInstance"

export const ReportProduct = async (data: any) => {
    try {
        const res = await axiosInstance.post("/report/",data);
        return res?.data;
    } catch (error) {
        throw error;
    }
    
}