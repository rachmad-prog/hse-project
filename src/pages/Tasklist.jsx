import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { LuPlus, LuTrash2 } from 'react-icons/lu';
import useCrud from '../utils/useCrud';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';

export default function Tasklist() {
  const { data, loading, page, pages, setPage, createItem, updateItem, deleteItem } = useCrud('/tasklist');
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

  const changeStatus = async (id, status) => {
    try {
      await updateItem(id, { status });
    } catch (err) {
      toast.error('Gagal mengubah status');
    }
  };

  const columns = [
    { key: 'title', label: 'Judul Tugas' },
    { key: 'priority', label: 'Prioritas' },
    { key: 'dueDate', label: 'Jatuh Tempo', render: (r) => r.dueDate ? new Date(r.dueDate).toLocaleDateString('id-ID') : '-' },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <select
          value={r.status}
          onChange={(e) => changeStatus(r.id, e.target.value)}
          className="text-xs border border-gray-200 dark:border-gray-600 bg-transparent rounded-md px-2 py-1"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Tasklist</h1>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <LuPlus size={16} /> Tambah Tugas
        </button>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          data={data}
          loading={loading}
          actions={(row) => (
            <button onClick={() => deleteItem(row.id)} className="text-danger hover:opacity-70">
              <LuTrash2 size={16} />
            </button>
          )}
        />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Tambah Tugas">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Judul</label>
            <input className="input-field" {...register('title', { required: true })} />
          </div>
          <div>
            <label className="label">Deskripsi</label>
            <textarea rows={2} className="input-field" {...register('description')} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Prioritas</label>
              <select className="input-field" {...register('priority')}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="label">Jatuh Tempo</label>
              <input type="date" className="input-field" {...register('dueDate')} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">Simpan</button>
        </form>
      </Modal>
    </div>
  );
}
