import { useEffect, useState } from 'react';
import { LuKeyRound, LuUsers, LuCalendarClock } from 'react-icons/lu';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Loader from '../components/Loader';
import Card from '../components/Card';

export default function AdminLicense() {
  const [license, setLicense] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/license')
      .then((res) => setLicense(res.data.data))
      .catch(() => toast.error('Gagal memuat data license'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!license) return <p className="text-gray-400">Data license tidak ditemukan.</p>;

  const daysLeft = Math.max(0, Math.ceil((new Date(license.expiresAt) - new Date()) / 86400000));
  const usagePct = Math.min(100, Math.round((license.currentUsers / license.maxUsers) * 100));

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">License Perusahaan</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card title="Tipe License" value={license.type} icon={LuKeyRound} color="primary" />
        <Card
          title="Kuota User"
          value={`${license.currentUsers}/${license.maxUsers}`}
          icon={LuUsers}
          color={usagePct >= 90 ? 'danger' : 'primary'}
        />
        <Card
          title="Masa Berlaku"
          value={`${daysLeft} hari`}
          icon={LuCalendarClock}
          color={daysLeft <= 7 ? 'danger' : 'success'}
        />
      </div>

      <div className="card">
        <h3 className="font-semibold mb-3">Detail Token License</h3>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-500">Status:</span> {license.isActive ? 'Aktif' : 'Nonaktif'}</p>
          <p><span className="text-gray-500">Berlaku Hingga:</span> {new Date(license.expiresAt).toLocaleDateString('id-ID')}</p>
          <p className="break-all"><span className="text-gray-500">License Key:</span> <code className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">{license.key.slice(0, 40)}...</code></p>
        </div>
        <p className="text-xs text-gray-400 mt-4">
          Hubungi tim sales untuk upgrade paket atau menambah kuota user.
        </p>
      </div>
    </div>
  );
}
