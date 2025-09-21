// src/api.js
import axios from "axios";
import { refreshAccessToken } from "../redux/actions/authActions";

// Change baseURL to use the proxy path
const api = axios.create({ baseURL: "/api" });

// Helper to get current state (lazy-load store to avoid SSR issues)
const getAccessToken = () => {
  const store = require("../redux/store").store; // Dynamic import
  return store.getState().auth.accessToken;
};

const getRefreshToken = () => {
  const store = require("../redux/store").store; // Dynamic import
  return store.getState().auth.refreshToken;
};

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const store = require("../redux/store").store; // Dynamic import
        const { accessToken } = await store.dispatch(
          refreshAccessToken({ refreshToken: getRefreshToken() })
        );
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        const store = require("../redux/store").store; // Dynamic import
        store.dispatch({ type: "AUTH/LOGOUT" });
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
