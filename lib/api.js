import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

export const getNotices = async () => {
  const { data } = await api.get("/notices");
  return data;
};

export const createNotice = async (notice) => {
  const { data } = await api.post("/notices", notice);
  return data;
};

export const updateNotice = async (id, notice) => {
  const { data } = await api.put(`/notices/${id}`, notice);
  return data;
};

export const deleteNotice = async (id) => {
  const { data } = await api.delete(`/notices/${id}`);
  return data;
};

export default api;