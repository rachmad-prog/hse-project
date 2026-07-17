import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LuHardHat, LuLoader } from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { registerCompany } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      await registerCompany(values);
      toast.success('Trial 14 hari aktif! Selamat bergabung.');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registrasi gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center mb-3">
            <LuHardHat className="text-white" size={28} />
          </div>
          <h1 className="text-2xl font-bold">Daftar Perusahaan</h1>
          <p className="text-gray-500 text-sm mt-1">Mulai trial 14 hari gratis</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
          <div>
            <label className="label">Nama Perusahaan</label>
            <input className="input-field" {...register('companyName', { required: true })} />
          </div>
          <div>
            <label className="label">Nama Anda</label>
            <input className="input-field" {...register('name', { required: true })} />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input-field" {...register('email', { required: true })} />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              type="password"
              className="input-field"
              {...register('password', { required: true, minLength: 6 })}
            />
            {errors.password && <p className="text-xs text-danger mt-1">Minimal 6 karakter</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading && <LuLoader className="animate-spin" size={16} />}
            Daftar
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-primary-600 font-medium">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
