// src/api/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000", // change this to your backend URL
});

export default API;
