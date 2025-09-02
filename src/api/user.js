import API from "./api";

export const registerUser = (data) => API.post("/register", data);
export const loginUser = (data) => API.post("/auth", data);
export const fetchPosts = () => API.get("/posts");

export const uploadPost = (formData) =>
  API.post("/post/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
});