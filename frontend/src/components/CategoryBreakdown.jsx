import React, { useMemo } from 'react';

const COLORS = [
  'bg-indigo-500',
  'bg-rose-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-sky-500',
  'bg-violet-500',
];

export default function CategoryBreakdown({ transactions = [] }) {
  const breakdown = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const total = expenses.reduce((sum, t) => sum + Number(t.amount || 0), 0);
    const map = {};
    expenses.forEach((t) => {
      const cat = t.category || 'სხვა';
      map[cat] = (map[cat] || 0) + Number(t.amount || 0);
    });
    return {
      total,
      items: Object.entries(map)
        .map(([name, amount]) => ({
          name,
          amount,
          percent: total > 0 ? Math.round((amount / total) * 100) : 0,
        }))
        .sort((a, b) => b.amount - a.amount),
    };
  }, [transactions]);

  return (
    <div className="glass-card rounded-2xl p-5 lg:p-6">
      <div className="mb-5">
        <h3 className="font-bold text-base">ხარჯები კატეგორიების მიხედვით</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          სულ დახარჯულია: <span className="font-semibold text-slate-700 dark:text-slate-200">{breakdown.total.toFixed(2)} ₾</span>
        </p>
      </div>

      {breakdown.items.length === 0 ? (
        <div className="py-12 text-center text-sm text-slate-400">
          ხარჯების კატეგორიები ჯერ არ არის დამატებული
        </div>
      ) : (
        <div className="space-y-4">
          {breakdown.items.slice(0, 6).map((item, idx) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium truncate">{item.name}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-semibold">{item.amount.toFixed(2)} ₾</span>
                  <span className="text-xs text-slate-400 w-9 text-right">{item.percent}%</span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${COLORS[idx % COLORS.length]}`}
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}