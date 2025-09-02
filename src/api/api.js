// src/api/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-powered-social-media-app.onrender.com", // change this to your backend URL
});

export default API;
