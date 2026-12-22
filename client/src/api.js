import axios from "axios";
import { auth } from "./FireBase/firebase.init";
import API_URL from "./apiUrl";

// Sends the signed-in user's Firebase token with every request
const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await auth.currentUser?.getIdToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
