export default function Card({ title, value, icon: Icon, color = 'primary', subtitle }) {
  const colorMap = {
    primary: 'bg-primary-50 text-primary-600 dark:bg-primary-500/10',
    danger: 'bg-red-50 text-danger dark:bg-red-500/10',
    warning: 'bg-amber-50 text-warning dark:bg-amber-500/10',
    success: 'bg-green-50 text-success dark:bg-green-500/10',
  };

  return (
    <div className="card flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      </div>
      {Icon && (
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
          <Icon size={22} />
        </div>
      )}
    </div>
  );
}
