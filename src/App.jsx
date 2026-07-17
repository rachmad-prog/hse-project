import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FitToWork from './pages/FitToWork';
import HazardReport from './pages/HazardReport';
import Take5 from './pages/Take5';
import Tasklist from './pages/Tasklist';
import PTO from './pages/PTO';
import Inspeksi from './pages/Inspeksi';
import AdminUsers from './pages/AdminUsers';
import AdminLicense from './pages/AdminLicense';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/fit-to-work" element={<FitToWork />} />
          <Route path="/hazard-report" element={<HazardReport />} />
          <Route path="/take5" element={<Take5 />} />
          <Route path="/tasklist" element={<Tasklist />} />
          <Route path="/pto" element={<PTO />} />
          <Route path="/inspeksi" element={<Inspeksi />} />

          <Route element={<ProtectedRoute roles={['ADMIN', 'SUPERVISOR']} />}>
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/license" element={<AdminLicense />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
