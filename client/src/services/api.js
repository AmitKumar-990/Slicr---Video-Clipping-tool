import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
});

export default api;