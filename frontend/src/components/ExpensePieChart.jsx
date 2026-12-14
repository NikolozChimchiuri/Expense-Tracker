import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#6366f1", "#f97316", "#10b981", "#ec4899", "#eab308", "#06b6d4", "#8b5cf6", "#ef4444"];

export default function ExpensePieChart({ byCategory }) {
  if (!byCategory || byCategory.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex items-center justify-center h-72 text-slate-400 dark:text-slate-500 text-sm">
        ამ თვეში ხარჯები არ არის დამატებული
      </div>
    );
  }

  const data = byCategory.map((c) => ({ name: c.category, value: c.total, percentage: c.percentage }));

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">ხარჯები კატეგორიების მიხედვით</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={(d) => `${d.percentage}%`}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value.toFixed(2)} ₾`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
