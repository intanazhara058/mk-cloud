import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-4b24a95b.up.railway.app",
});

export default api;
