import { useEffect, useState } from 'react';
import { LuUsers, LuTriangleAlert, LuHeartPulse, LuClipboardList, LuCalendarDays } from 'react-icons/lu';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../api/axios';
import Card from '../components/Card';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/dashboard/summary')
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Memuat dashboard..." />;

  const chartData = [
    { name: 'Hazard Terbuka', value: data?.hazardOpen || 0 },
    { name: 'Total Hazard', value: data?.hazardTotal || 0 },
    { name: 'Tugas Pending', value: data?.pendingTasks || 0 },
    { name: 'PTO Pending', value: data?.pendingPTO || 0 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Selamat datang, {user?.name} 👋</h1>
        <p className="text-gray-500 text-sm mt-1">Ringkasan aktivitas HSE hari ini</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Total User" value={data?.totalUsers ?? 0} icon={LuUsers} color="primary" />
        <Card title="Hazard Terbuka" value={data?.hazardOpen ?? 0} icon={LuTriangleAlert} color="danger" />
        <Card title="Not Fit Hari Ini" value={data?.fitTodayNotFit ?? 0} icon={LuHeartPulse} color="warning" />
        <Card title="Tugas Pending" value={data?.pendingTasks ?? 0} icon={LuClipboardList} color="primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <h3 className="font-semibold mb-4">Ringkasan Statistik</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <LuCalendarDays size={18} /> Inspeksi Terakhir
          </h3>
          {data?.recentInspeksi?.length ? (
            <ul className="space-y-3">
              {data.recentInspeksi.map((i) => (
                <li key={i.id} className="text-sm flex justify-between border-b border-gray-50 dark:border-gray-700 pb-2">
                  <span>{i.area}</span>
                  <span className="text-gray-400">{new Date(i.createdAt).toLocaleDateString('id-ID')}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">Belum ada inspeksi</p>
          )}
        </div>
      </div>
    </div>
  );
}
