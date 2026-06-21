import api from "./api";

export const fetchPosts = (params = {}) => api.get("/posts", { params });

export const fetchPostById = (id) => api.get(`/posts/${id}`);

export const fetchMyPosts = () => api.get("/posts/me/all");

export const createPost = (data) => api.post("/posts", data);

export const updatePost = (id, data) => api.put(`/posts/${id}`, data);

export const deletePost = (id) => api.delete(`/posts/${id}`);
