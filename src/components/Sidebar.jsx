import { NavLink } from 'react-router-dom';
import {
  LuLayoutDashboard, LuHeartPulse, LuTriangleAlert, LuListChecks,
  LuClipboardCheck, LuCalendarDays, LuClipboardList, LuUsers, LuKeyRound,
} from 'react-icons/lu';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Dashboard', icon: LuLayoutDashboard, end: true },
  { to: '/fit-to-work', label: 'Fit To Work', icon: LuHeartPulse },
  { to: '/hazard-report', label: 'Hazard Report', icon: LuTriangleAlert },
  { to: '/take5', label: 'Take 5', icon: LuListChecks },
  { to: '/tasklist', label: 'Tasklist', icon: LuClipboardList },
  { to: '/pto', label: 'PTO', icon: LuCalendarDays },
  { to: '/inspeksi', label: 'Inspeksi', icon: LuClipboardCheck },
];

const adminLinks = [
  { to: '/admin/users', label: 'Manajemen User', icon: LuUsers },
  { to: '/admin/license', label: 'License', icon: LuKeyRound },
];

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed lg:static z-40 top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 flex flex-col transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 flex items-center px-6 border-b border-gray-100 dark:border-gray-700">
          <span className="text-xl font-bold text-primary-600">HSE</span>
          <span className="ml-1 text-xl font-bold text-gray-700 dark:text-gray-200">System</span>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}

          {(user?.role === 'ADMIN' || user?.role === 'SUPERVISOR') && (
            <>
              <p className="px-3 pt-4 pb-1 text-xs font-semibold uppercase text-gray-400">Admin</p>
              {adminLinks
                .filter((link) => !(link.to === '/admin/license' && user?.role === 'ADMIN'))
                .map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </>
          )}
        </nav>
      </aside>
    </>
  );
}
