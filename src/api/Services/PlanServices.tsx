import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

export const fetchPaymentPlans = async (type: any) => {
  try {
    let res;
    if (!type) {
      res = await axiosInstance.get(`/plan`);
    } else {
      res = await axiosInstance.get(`/plan?type=${type}`);
    }
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const PurchasePlan = async (data: any) => {
  try {
    const res = await axiosInstance.post("/payment/plan", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetTransactionHistory = async (id: any) => {
  try {
    const res = await axiosInstance.get(`/payment/user/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const GetBumpsHistory = async () => {
  try {
    const res = await axiosInstance.get(`/plan/bumps`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const CancelSubscription = async () => {
  try {
    const res = await axiosInstance.post("/payment/green/subscription/cancel");
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const AutoRenewalSubscription = async (data: any) => {
  try {
    const res = await axiosInstance.patch(
      "/payment/green/subscription/auto-renewal",
      data,
    );
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const PlanCheckout = async (data: any) => {
  try {
    const res = await axiosInstance.post("/money/green/checkout", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const VerifyPurchasePlan = async (data: any) => {
  try {
    const res = await axiosInstance.post("/verification", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const PurchaseAddons = async (data: any) => {
  try {
    const res = await axiosInstance.post("/payment/addons", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const getPaymentSumary = async () => {
  try {
    const res = await axiosInstance.get("/payment/summary");
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const getPlanverificationList = async ({ status, page, limit }: any) => {
  try {
    const res = await axiosInstance.get(`/verification`, {
      params: {
        status,
        page,
        limit,
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const UpdatePlanVerifyStatus = async (id: any, data: any) => {
  try {
    const res = await axiosInstance.put(`/verification/${id}`, data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

export const getPaidListing = async () => {
  try {
    const res = await axiosInstance.get("/payment/");
    return res?.data;
  } catch (error) {
    throw error;
  }
};
export const getPaidListingDetail = async (id: any) => {
  try {
    const res = await axiosInstance.get(`/payment/user/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
