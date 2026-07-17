import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { LuPlus } from 'react-icons/lu';
import useCrud from '../utils/useCrud';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';

export default function Take5() {
  const { data, loading, page, pages, setPage, createItem } = useCrud('/take5');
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
    { key: 'task', label: 'Pekerjaan' },
    { key: 'location', label: 'Lokasi' },
    { key: 'hazards', label: 'Potensi Bahaya' },
    { key: 'isSafe', label: 'Aman?', render: (r) => (r.isSafe ? 'Ya' : 'Tidak') },
    { key: 'createdAt', label: 'Tanggal', render: (r) => new Date(r.createdAt).toLocaleDateString('id-ID') },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Take 5 (Stop, Look, Think)</h1>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <LuPlus size={16} /> Take 5 Baru
        </button>
      </div>

      <div className="card">
        <DataTable columns={columns} data={data} loading={loading} />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Form Take 5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Pekerjaan yang akan dilakukan</label>
            <input className="input-field" {...register('task', { required: true })} />
          </div>
          <div>
            <label className="label">Lokasi</label>
            <input className="input-field" {...register('location')} />
          </div>
          <div>
            <label className="label">Potensi Bahaya</label>
            <textarea rows={2} className="input-field" {...register('hazards', { required: true })} />
          </div>
          <div>
            <label className="label">Tindakan Pengendalian</label>
            <textarea rows={2} className="input-field" {...register('controls', { required: true })} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked {...register('isSafe')} /> Pekerjaan aman untuk dilanjutkan
          </label>
          <button type="submit" className="btn-primary w-full">Simpan</button>
        </form>
      </Modal>
    </div>
  );
}
