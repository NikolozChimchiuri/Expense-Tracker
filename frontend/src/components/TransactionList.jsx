import React, { useState } from 'react';

export default function TransactionList({ transactions = [], onDelete, searchQuery = '' }) {
  const [filterType, setFilterType] = useState('all');

  const filtered = transactions.filter((t) => {
    const matchesType = filterType === 'all' || t.type === filterType;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (t.category || '').toLowerCase().includes(q) ||
      (t.description || '').toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  return (
    <div className="glass-card rounded-2xl p-5 lg:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="font-bold text-base">ტრანზაქციების ისტორია</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            სულ ნაჩვენებია {filtered.length} ჩანაწერი
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start">
          {[
            { id: 'all', label: 'ყველა' },
            { id: 'income', label: 'შემოსავალი' },
            { id: 'expense', label: 'ხარჯი' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center text-sm text-slate-400">
          ჩანაწერები ვერ მოიძებნა
        </div>
      ) : (
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
          {filtered.map((t) => {
            const isIncome = t.type === 'income';
            return (
              <div
                key={t.id}
                className="py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 px-2 -mx-2 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 ${
                      isIncome
                        ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400'
                        : 'bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400'
                    }`}
                  >
                    {isIncome ? '↗' : '↘'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {t.description || t.category}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.category} · {t.date ? new Date(t.date).toLocaleDateString('ka-GE') : 'დღეს'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-sm font-bold ${
                      isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isIncome ? '+' : '-'}{Number(t.amount || 0).toFixed(2)} ₾
                  </span>
                  {onDelete && (
                    <button
                      onClick={() => onDelete(t.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors text-xs"
                      title="წაშლა"
                    >
                      🗑
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}