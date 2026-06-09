import axios from "axios";
import { ENV } from "@/utils/env";

const api = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(
  (config) => {
    console.log(`--> ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => {
    console.log(`<-- ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.log("API Error:", error.config?.url, error.response?.status);
    return Promise.reject(error);
  }
);

export default api;
