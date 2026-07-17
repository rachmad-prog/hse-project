import { useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { LuPlus, LuTrash2 } from 'react-icons/lu';
import useCrud from '../utils/useCrud';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';

const DEFAULT_ITEMS = ['APD Lengkap', 'Area Kerja Bersih', 'Alat Berfungsi Baik', 'Rambu K3 Terpasang'];

export default function Inspeksi() {
  const { data, loading, page, pages, setPage, createItem } = useCrud('/inspeksi');
  const [open, setOpen] = useState(false);
  const [photoFile, setPhotoFile] = useState(null);
  const { register, control, handleSubmit, reset, watch } = useForm({
    defaultValues: { area: '', checklist: DEFAULT_ITEMS.map((item) => ({ item, status: 'OK', remark: '' })) },
  });
  const { fields } = useFieldArray({ control, name: 'checklist' });

  const checklistValues = watch('checklist');
  const score = checklistValues
    ? Math.round((checklistValues.filter((c) => c.status === 'OK').length / checklistValues.length) * 100)
    : 0;

  const onSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append('area', values.area);
      formData.append('checklist', JSON.stringify(values.checklist));
      formData.append('score', score);
      if (photoFile) formData.append('photo', photoFile);
      await createItem(formData, true);
      reset();
      setPhotoFile(null);
      setOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan inspeksi');
    }
  };

  const columns = [
    { key: 'area', label: 'Area' },
    { key: 'score', label: 'Skor', render: (r) => `${r.score ?? '-'}%` },
    { key: 'user', label: 'Inspektor', render: (r) => r.user?.name || '-' },
    { key: 'createdAt', label: 'Tanggal', render: (r) => new Date(r.createdAt).toLocaleDateString('id-ID') },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Inspeksi Checklist Digital</h1>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <LuPlus size={16} /> Inspeksi Baru
        </button>
      </div>

      <div className="card">
        <DataTable columns={columns} data={data} loading={loading} />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Form Inspeksi" size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Area / Lokasi</label>
            <input className="input-field" {...register('area', { required: true })} />
          </div>

          <div className="space-y-2">
            <label className="label">Checklist</label>
            {fields.map((field, index) => (
              <div key={field.id} className="grid grid-cols-12 gap-2 items-center border border-gray-100 dark:border-gray-700 rounded-lg p-2">
                <span className="col-span-5 text-sm">{field.item}</span>
                <select className="col-span-3 input-field py-1.5 text-xs" {...register(`checklist.${index}.status`)}>
                  <option value="OK">OK</option>
                  <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                  <option value="NA">N/A</option>
                </select>
                <input
                  className="col-span-4 input-field py-1.5 text-xs"
                  placeholder="Catatan"
                  {...register(`checklist.${index}.remark`)}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/30 rounded-lg px-4 py-3">
            <span className="text-sm font-medium">Skor Kepatuhan</span>
            <span className="text-lg font-bold text-primary-600">{score}%</span>
          </div>

          <div>
            <label className="label">Foto Dokumentasi (opsional)</label>
            <input type="file" accept="image/*" className="input-field" onChange={(e) => setPhotoFile(e.target.files[0])} />
          </div>

          <button type="submit" className="btn-primary w-full">Simpan Inspeksi</button>
        </form>
      </Modal>
    </div>
  );
}
