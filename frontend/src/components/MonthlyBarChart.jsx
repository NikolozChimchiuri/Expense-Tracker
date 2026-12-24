import React, { useMemo } from 'react';

const MONTHS_KA = ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'];

export default function MonthlyBarChart({ transactions = [] }) {
  const data = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      const dateStr = t.date || t.created_at;
      const d = dateStr ? new Date(dateStr) : new Date();
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = `${MONTHS_KA[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`;
      if (!map[key]) map[key] = { key, label, income: 0, expense: 0 };
      if (t.type === 'income') map[key].income += Number(t.amount || 0);
      else map[key].expense += Number(t.amount || 0);
    });
    return Object.values(map).sort((a, b) => a.key.localeCompare(b.key)).slice(-6);
  }, [transactions]);

  const maxVal = Math.max(
    100,
    ...data.flatMap((d) => [d.income, d.expense])
  );

  return (
    <div className="glass-card rounded-2xl p-5 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-base">შემოსავალი და ხარჯი თვეების მიხედვით</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            ბოლო 6 აქტიური თვის შედარება
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            შემოსავალი
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            ხარჯი
          </span>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="h-52 flex items-center justify-center text-sm text-slate-400">
          დიაგრამის საჩვენებლად დაამატეთ ტრანზაქციები
        </div>
      ) : (
        <div className="h-56 flex items-end justify-around gap-3 pt-6 pb-2 border-b border-slate-200/80 dark:border-slate-800/80">
          {data.map((item) => {
            const incH = Math.max(4, Math.round((item.income / maxVal) * 100));
            const expH = Math.max(4, Math.round((item.expense / maxVal) * 100));
            return (
              <div key={item.key} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div className="flex items-end gap-1.5 sm:gap-2 w-full justify-center h-[85%]">
                  <div
                    className="w-4 sm:w-6 bg-emerald-500/90 hover:bg-emerald-500 rounded-t-lg transition-all duration-300 relative"
                    style={{ height: `${incH}%` }}
                    title={`შემოსავალი: ${item.income.toFixed(2)} ₾`}
                  />
                  <div
                    className="w-4 sm:w-6 bg-rose-500/90 hover:bg-rose-500 rounded-t-lg transition-all duration-300 relative"
                    style={{ height: `${expH}%` }}
                    title={`ხარჯი: ${item.expense.toFixed(2)} ₾`}
                  />
                </div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-2">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}