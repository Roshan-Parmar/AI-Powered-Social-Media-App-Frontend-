import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-powered-social-media-app.onrender.com",
  withCredentials: true 
});

export default API;
