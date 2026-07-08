import { useEffect, useState } from "react";
import {
  getNotices,
  createNotice,
  updateNotice,
  deleteNotice,
} from "../lib/api";

export default function useNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotices = async () => {
    try {
      setLoading(true);

      const data = await getNotices();

      setNotices(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const addNotice = async (notice) => {
    await createNotice(notice);
    fetchNotices();
  };

  const editNotice = async (id, notice) => {
    await updateNotice(id, notice);
    fetchNotices();
  };

  const removeNotice = async (id) => {
    await deleteNotice(id);
    fetchNotices();
  };

  return {
    notices,
    loading,
    fetchNotices,
    addNotice,
    editNotice,
    removeNotice,
  };
}