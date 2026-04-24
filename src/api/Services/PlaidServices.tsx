import axiosInstance from "../Api/AxiosInstance/AxiosInstance";

// Create Link Token for Plaid
export const createPlaidLinkToken = async () => {
  try {
    const res = await axiosInstance.post("/plaid/create-link-token", {});
    return res?.data;
  } catch (error) {
    throw error;
  }
};

// Exchange public token for account linking
export const exchangePlaidToken = async (data: any) => {
  try {
    console.log(data, "datadatadtaa");
    const res = await axiosInstance.post("/plaid/exchange-token", data);
    return res?.data;
  } catch (error) {
    throw error;
  }
};

// Get linked bank accounts
export const getLinkedBankAccounts = async () => {
  try {
    const res = await axiosInstance.get("/plaid/accounts");
    return res?.data;
  } catch (error) {
    throw error;
  }
};

// Delete bank account
export const deleteBankAccount = async (id: number) => {
  try {
    const res = await axiosInstance.delete(`/plaid/accounts/${id}`);
    return res?.data;
  } catch (error) {
    throw error;
  }
};
