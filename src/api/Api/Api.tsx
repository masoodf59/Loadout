import axios from "axios";
import type { AxiosError, InternalAxiosRequestConfig } from "axios";
import { toast } from "sonner";

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  skipAuth?: boolean;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL as string,
  timeout: 1000,
});

api.interceptors.request.use(
  (config: CustomAxiosRequestConfig) => {
    if (!navigator.onLine) {
      toast.error("No internet connection");
      return Promise.reject(new Error("No internet connection"));
    }

    if (config.skipAuth) {
      return config;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      toast.error("Session expired, please login again");
    //   window.location.href = "/login-page";
      return Promise.reject(new Error("No auth token found"));
    }

    if (config.headers) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    toast.error("Request setup failed");
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.code === "ECONNABORTED") {
      toast.error("Request timed out");
    }

    if (!navigator.onLine) {
      toast.error("You are offline");
    }

    const status = error.response?.status;

    if (status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      toast.error("Unauthorized, please login again");
      window.location.href = "/login-page";
    }

    if (status === 403) {
      toast.error("Permission denied");
    }

    if (status && status >= 500) {
      toast.error("Server error, please try later");
    }

    return Promise.reject(error);
  }
);

export default api;
