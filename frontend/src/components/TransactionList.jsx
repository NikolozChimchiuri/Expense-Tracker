export default function TransactionList({ transactions, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center text-slate-400 dark:text-slate-500 text-sm">
        ჩანაწერები ვერ მოიძებნა
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl divide-y divide-slate-100 dark:divide-slate-700 overflow-hidden">
      {transactions.map((t) => (
        <div key={t.id} className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-sm font-medium text-slate-800 dark:text-white">
              {t.category}
              {t.description ? (
                <span className="text-slate-400 dark:text-slate-500 font-normal"> · {t.description}</span>
              ) : null}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              {new Date(t.date).toLocaleDateString("ka-GE")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-sm font-semibold ${
                t.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
              }`}
            >
              {t.type === "income" ? "+" : "-"}
              {t.amount.toLocaleString("ka-GE", { maximumFractionDigits: 2 })} ₾
            </span>
            <button
              onClick={() => onEdit(t)}
              className="text-xs text-slate-400 hover:text-brand-600 dark:hover:text-brand-400"
            >
              რედაქტირება
            </button>
            <button
              onClick={() => onDelete(t.id)}
              className="text-xs text-slate-400 hover:text-red-600 dark:hover:text-red-400"
            >
              წაშლა
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
