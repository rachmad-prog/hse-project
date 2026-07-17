import Loader from './Loader';
import EmptyState from './EmptyState';

// Tabel generik reusable: columns = [{ key, label, render? }]
export default function DataTable({ columns, data, loading, actions }) {
  if (loading) return <Loader />;
  if (!data?.length) return <EmptyState />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700">
            {columns.map((col) => (
              <th key={col.key} className="py-3 px-3 font-medium whitespace-nowrap">
                {col.label}
              </th>
            ))}
            {actions && <th className="py-3 px-3 font-medium text-right">Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              className="border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30"
            >
              {columns.map((col) => (
                <td key={col.key} className="py-3 px-3 whitespace-nowrap">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              {actions && <td className="py-3 px-3 text-right">{actions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
