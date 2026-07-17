import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';

// Hook generik untuk operasi CRUD + pagination pada satu endpoint modul (Take5, Tasklist, PTO, dst)
export default function useCrud(endpoint) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { data: res } = await api.get(endpoint, { params: { page, limit: 10 } });
      setData(res.data);
      setPages(res.pagination?.pages || 1);
    } catch (err) {
      toast.error('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  }, [endpoint, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const createItem = async (payload, isFormData = false) => {
    await api.post(endpoint, payload, isFormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : {});
    toast.success('Data berhasil disimpan');
    fetchData();
  };

  const updateItem = async (id, payload, isFormData = false) => {
    await api.put(`${endpoint}/${id}`, payload, isFormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : {});
    toast.success('Data berhasil diperbarui');
    fetchData();
  };

  const deleteItem = async (id) => {
    await api.delete(`${endpoint}/${id}`);
    toast.success('Data berhasil dihapus');
    fetchData();
  };

  return { data, loading, page, pages, setPage, fetchData, createItem, updateItem, deleteItem };
}
