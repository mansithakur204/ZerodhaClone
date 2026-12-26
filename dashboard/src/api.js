import axios from "axios";

export const LANDING_URL = process.env.REACT_APP_LANDING_URL ?? "http://localhost:3000";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:3002/api",
  withCredentials: true, // send the login cookie
});

// Not logged in (or session expired): go to the login page
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) window.location.href = `${LANDING_URL}/login`;
    return Promise.reject(err);
  }
);

export const errorMessage = (err) =>
  err.response?.data?.message || "Could not reach the server. Please try again.";

export default api;
