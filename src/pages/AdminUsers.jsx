import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { LuPlus, LuTrash2, LuPencil } from 'react-icons/lu';
import useCrud from '../utils/useCrud';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';

export default function AdminUsers() {
  const { data, loading, page, pages, setPage, createItem, updateItem, deleteItem } = useCrud('/users');
  const visibleData = data.filter((u) => u.role !== 'SUPERVISOR');
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const { register, handleSubmit, reset } = useForm();
  const {
    register: registerEdit,
    handleSubmit: handleEditSubmit,
    reset: resetEdit,
  } = useForm();

  const onSubmit = async (values) => {
    try {
      await createItem(values);
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menambah user');
    }
  };

  const openEdit = (row) => {
    setEditingUser(row);
    resetEdit({
      name: row.name,
      role: row.role,
      position: row.position || '',
    });
    setEditOpen(true);
  };

  const onEditSubmit = async (values) => {
    try {
      await updateItem(editingUser.id, values);
      setEditOpen(false);
      setEditingUser(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memperbarui user');
    }
  };

  const toggleActive = async (row) => {
    try {
      await updateItem(row.id, { isActive: !row.isActive });
    } catch (err) {
      toast.error('Gagal mengubah status user');
    }
  };

  const columns = [
    { key: 'name', label: 'Nama' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    {
      key: 'isActive',
      label: 'Status',
      render: (r) => (
        <button
          onClick={() => toggleActive(r)}
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            r.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
          }`}
        >
          {r.isActive ? 'Aktif' : 'Nonaktif'}
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Manajemen User</h1>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <LuPlus size={16} /> Tambah User
        </button>
      </div>

      <div className="card">
        <DataTable
          columns={columns}
          data={visibleData}
          loading={loading}
          actions={(row) => (
            <div className="flex items-center justify-end gap-3">
              <button onClick={() => openEdit(row)} className="text-primary-600 hover:opacity-70">
                <LuPencil size={16} />
              </button>
              <button onClick={() => deleteItem(row.id)} className="text-danger hover:opacity-70">
                <LuTrash2 size={16} />
              </button>
            </div>
          )}
        />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Tambah User Baru">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Nama Lengkap</label>
            <input className="input-field" {...register('name', { required: true })} />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input-field" {...register('email', { required: true })} />
          </div>
          <div>
            <label className="label">Password Sementara</label>
            <input type="text" className="input-field" {...register('password', { required: true, minLength: 6 })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Role</label>
              <select className="input-field" {...register('role')}>
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <div>
              <label className="label">Jabatan</label>
              <input className="input-field" {...register('position')} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">Simpan</button>
        </form>
      </Modal>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit User">
        <form onSubmit={handleEditSubmit(onEditSubmit)} className="space-y-4">
          <div>
            <label className="label">Nama Lengkap</label>
            <input className="input-field" {...registerEdit('name', { required: true })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Role</label>
              <select className="input-field" {...registerEdit('role')}>
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <div>
              <label className="label">Jabatan</label>
              <input className="input-field" {...registerEdit('position')} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">Simpan Perubahan</button>
        </form>
      </Modal>
    </div>
  );
}
