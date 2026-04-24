import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetAllPoliciesData = async () => {
  const res = await axiosInstance.get("/policy");
  return res?.data;
};
export const UpdatePolicyData = async (data: any) => {
  const res = await axiosInstance.put("/policy/3", data);
  return res?.data;
};
export const UpdateRefundPolicyData = async (data: any) => {
  const res = await axiosInstance.put("/policy/1", data);
  return res?.data;
};
export const UpdateTermsAndConditionData = async (data: any) => {
  const res = await axiosInstance.put("/policy/2", data);
  return res?.data;
};
export const UpdateDesclaimerData = async (data: any) => {
  const res = await axiosInstance.put("/policy/4", data);
  return res?.data;
};
export const UpdateCommunityGuidelinesData = async (data: any) => {
  const res = await axiosInstance.put("/policy/5", data);
  return res?.data;
};
export const GetPrivacyPolicyData = async (id: any) => {
  const res = await axiosInstance.get(`/policy/${id}`);
  return res?.data;
};
