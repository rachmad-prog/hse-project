import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { LuPlus, LuCheck, LuX } from 'react-icons/lu';
import useCrud from '../utils/useCrud';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function PTO() {
  const { data, loading, page, pages, setPage, createItem, fetchData } = useCrud('/pto');
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const canApprove = user?.role === 'ADMIN' || user?.role === 'SUPERVISOR';

  const onSubmit = async (values) => {
    try {
      await createItem(values);
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan');
    }
  };

  const setApproval = async (id, status) => {
    try {
      await api.put(`/pto/${id}/approval`, { status });
      toast.success(`Permohonan ${status === 'APPROVED' ? 'disetujui' : 'ditolak'}`);
      fetchData();
    } catch (err) {
      toast.error('Gagal memperbarui status');
    }
  };

  const columns = [
    { key: 'user', label: 'Nama', render: (r) => r.user?.name || '-' },
    { key: 'type', label: 'Jenis' },
    { key: 'startDate', label: 'Mulai', render: (r) => new Date(r.startDate).toLocaleDateString('id-ID') },
    { key: 'endDate', label: 'Selesai', render: (r) => new Date(r.endDate).toLocaleDateString('id-ID') },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Permintaan Cuti / Izin (PTO)</h1>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <LuPlus size={16} /> Ajukan
        </button>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          data={data}
          loading={loading}
          actions={
            canApprove
              ? (row) =>
                  row.status === 'PENDING' && (
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => setApproval(row.id, 'APPROVED')} className="text-success hover:opacity-70">
                        <LuCheck size={16} />
                      </button>
                      <button onClick={() => setApproval(row.id, 'REJECTED')} className="text-danger hover:opacity-70">
                        <LuX size={16} />
                      </button>
                    </div>
                  )
              : undefined
          }
        />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Ajukan Cuti / Izin">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Jenis</label>
            <select className="input-field" {...register('type', { required: true })}>
              <option value="Cuti Tahunan">Cuti Tahunan</option>
              <option value="Sakit">Sakit</option>
              <option value="Izin">Izin</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Tanggal Mulai</label>
              <input type="date" className="input-field" {...register('startDate', { required: true })} />
            </div>
            <div>
              <label className="label">Tanggal Selesai</label>
              <input type="date" className="input-field" {...register('endDate', { required: true })} />
            </div>
          </div>
          <div>
            <label className="label">Alasan</label>
            <textarea rows={2} className="input-field" {...register('reason')} />
          </div>
          <button type="submit" className="btn-primary w-full">Ajukan</button>
        </form>
      </Modal>
    </div>
  );
}
