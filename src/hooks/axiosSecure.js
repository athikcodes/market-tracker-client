import axios from "axios";

const axiosSecure = axios.create({
  baseURL: 'https://the-market-tracker-server.vercel.app' // change if needed
});

axiosSecure.interceptors.request.use((config) => {
  const token = localStorage.getItem('access-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

export default axiosSecure;
