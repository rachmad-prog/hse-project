import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { LuPlus } from 'react-icons/lu';
import useCrud from '../utils/useCrud';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';

export default function FitToWork() {
  const { data, loading, page, pages, setPage, createItem } = useCrud('/fit-to-work');
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (values) => {
    try {
      await createItem(values);
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan');
    }
  };

  const columns = [
    { key: 'user', label: 'Nama', render: (r) => r.user?.name || '-' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'bloodPressure', label: 'Tekanan Darah' },
    { key: 'heartRate', label: 'Detak Jantung' },
    { key: 'createdAt', label: 'Tanggal', render: (r) => new Date(r.createdAt).toLocaleString('id-ID') },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Fit To Work</h1>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <LuPlus size={16} /> Isi Form
        </button>
      </div>

      <div className="card">
        <DataTable columns={columns} data={data} loading={loading} />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Form Fit To Work">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Status Kesehatan</label>
            <select className="input-field" {...register('status', { required: true })}>
              <option value="Fit">Fit</option>
              <option value="Not Fit">Not Fit</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Tekanan Darah</label>
              <input className="input-field" placeholder="120/80" {...register('bloodPressure')} />
            </div>
            <div>
              <label className="label">Detak Jantung</label>
              <input type="number" className="input-field" {...register('heartRate')} />
            </div>
          </div>
          <div>
            <label className="label">Tingkat Kelelahan</label>
            <select className="input-field" {...register('fatigueLevel')}>
              <option value="Rendah">Rendah</option>
              <option value="Sedang">Sedang</option>
              <option value="Tinggi">Tinggi</option>
            </select>
          </div>
          <div>
            <label className="label">Catatan</label>
            <textarea className="input-field" rows={3} {...register('notes')} />
          </div>
          <button type="submit" className="btn-primary w-full">Simpan</button>
        </form>
      </Modal>
    </div>
  );
}
