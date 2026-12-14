export default function StatCards({ summary }) {
  const cards = [
    {
      label: "ბალანსი",
      value: summary.balance,
      accent: summary.balance >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400",
    },
    { label: "შემოსავალი", value: summary.total_income, accent: "text-emerald-600 dark:text-emerald-400" },
    { label: "ხარჯი", value: summary.total_expense, accent: "text-red-600 dark:text-red-400" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4"
        >
          <p className="text-sm text-slate-500 dark:text-slate-400">{c.label}</p>
          <p className={`text-2xl font-semibold mt-1 ${c.accent}`}>
            {c.value.toLocaleString("ka-GE", { maximumFractionDigits: 2 })} ₾
          </p>
        </div>
      ))}
    </div>
  );
}
