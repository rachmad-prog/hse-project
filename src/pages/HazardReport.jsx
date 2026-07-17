import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { LuPlus, LuChevronLeft, LuChevronRight, LuCheck } from 'react-icons/lu';
import useCrud from '../utils/useCrud';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';

const STEPS = ['Detail Kejadian', 'Tingkat Risiko', 'Foto Bukti'];

export default function HazardReport() {
  const { data, loading, page, pages, setPage, createItem } = useCrud('/hazard-reports');
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [photoFile, setPhotoFile] = useState(null);
  const { register, handleSubmit, trigger, reset, formState: { errors } } = useForm();

  const closeModal = () => {
    setOpen(false);
    setStep(0);
    setPhotoFile(null);
    reset();
  };

  const next = async () => {
    const fieldsByStep = [
      ['title', 'description', 'location'],
      ['riskLevel'],
      [],
    ];
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (values) => {
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([k, v]) => formData.append(k, v));
      if (photoFile) formData.append('photo', photoFile);
      await createItem(formData, true);
      closeModal();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan laporan');
    }
  };

  const columns = [
    { key: 'title', label: 'Judul' },
    { key: 'location', label: 'Lokasi' },
    { key: 'riskLevel', label: 'Risiko', render: (r) => <StatusBadge status={r.riskLevel} /> },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'user', label: 'Pelapor', render: (r) => r.user?.name || '-' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Hazard Report</h1>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <LuPlus size={16} /> Lapor Bahaya
        </button>
      </div>

      <div className="card">
        <DataTable columns={columns} data={data} loading={loading} />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>

      <Modal open={open} onClose={closeModal} title={`Laporan Bahaya - ${STEPS[step]}`}>
        {/* Step indicator */}
        <div className="flex items-center mb-6">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                  i <= step ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {i < step ? <LuCheck size={14} /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-0.5 flex-1 mx-2 ${i < step ? 'bg-primary-600' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {step === 0 && (
            <>
              <div>
                <label className="label">Judul Kejadian</label>
                <input className="input-field" {...register('title', { required: 'Wajib diisi' })} />
                {errors.title && <p className="text-xs text-danger mt-1">{errors.title.message}</p>}
              </div>
              <div>
                <label className="label">Deskripsi</label>
                <textarea rows={3} className="input-field" {...register('description', { required: 'Wajib diisi' })} />
                {errors.description && <p className="text-xs text-danger mt-1">{errors.description.message}</p>}
              </div>
              <div>
                <label className="label">Lokasi</label>
                <input className="input-field" {...register('location', { required: 'Wajib diisi' })} />
                {errors.location && <p className="text-xs text-danger mt-1">{errors.location.message}</p>}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div>
                <label className="label">Kategori</label>
                <input className="input-field" placeholder="Mekanikal / Listrik / Kimia..." {...register('category')} />
              </div>
              <div>
                <label className="label">Tingkat Risiko</label>
                <select className="input-field" {...register('riskLevel', { required: true })}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Extreme">Extreme</option>
                </select>
              </div>
            </>
          )}

          {step === 2 && (
            <div>
              <label className="label">Foto Bukti (opsional)</label>
              <input
                type="file"
                accept="image/*"
                className="input-field"
                onChange={(e) => setPhotoFile(e.target.files[0])}
              />
            </div>
          )}

          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="btn-secondary flex items-center gap-1 disabled:opacity-40"
            >
              <LuChevronLeft size={16} /> Kembali
            </button>

            {step < STEPS.length - 1 ? (
              <button type="button" onClick={next} className="btn-primary flex items-center gap-1">
                Lanjut <LuChevronRight size={16} />
              </button>
            ) : (
              <button type="submit" className="btn-primary">Kirim Laporan</button>
            )}
          </div>
        </form>
      </Modal>
    </div>
  );
}
