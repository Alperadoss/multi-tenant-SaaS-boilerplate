import axios from "axios";
const API_URL = process.env.NODE_ENV === "development" ? "http://localhost:8000" : process.env.NEXT_PUBLIC_API_URL;
const api = axios.create({
    baseURL: `${API_URL}/api`,
    timeout: 30000, // 30 seconds
    withCredentials: true,
});

export default api;
