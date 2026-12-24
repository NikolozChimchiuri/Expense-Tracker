import React from 'react';

function formatMoney(amount) {
  return new Intl.NumberFormat('ka-GE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));
}

export default function StatCards({ transactions = [] }) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const balance = income - expense;
  const savingsRate = income > 0 ? Math.max(0, Math.round(((income - expense) / income) * 100)) : 0;

  const cards = [
    {
      label: 'მიმდინარე ბალანსი',
      value: `${formatMoney(balance)} ₾`,
      badge: balance >= 0 ? 'დადებითი' : 'დეფიციტი',
      badgeClass:
        balance >= 0
          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
          : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400',
      gradient: 'from-indigo-600 to-violet-600',
      icon: '💼',
      featured: true,
    },
    {
      label: 'სულ შემოსავალი',
      value: `+${formatMoney(income)} ₾`,
      badge: `${transactions.filter((t) => t.type === 'income').length} ჩანაწერი`,
      badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400',
      icon: '↗️',
    },
    {
      label: 'სულ ხარჯი',
      value: `-${formatMoney(expense)} ₾`,
      badge: `${transactions.filter((t) => t.type === 'expense').length} ჩანაწერი`,
      badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400',
      icon: '↘️',
    },
    {
      label: 'დაზოგვის მაჩვენებელი',
      value: `${savingsRate}%`,
      badge: savingsRate >= 20 ? 'შესანიშნავია' : 'შეიძლება მეტი',
      badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400',
      icon: '🎯',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 ${
            card.featured
              ? `bg-gradient-to-br ${card.gradient} text-white shadow-lg shadow-indigo-500/25`
              : 'glass-card hover:shadow-md'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-4">
            <span
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                card.featured
                  ? 'bg-white/20 backdrop-blur-sm'
                  : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              {card.icon}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                card.featured ? 'bg-white/20 text-white' : card.badgeClass
              }`}
            >
              {card.badge}
            </span>
          </div>

          <p
            className={`text-xs font-medium mb-1 ${
              card.featured ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {card.label}
          </p>
          <h3 className="text-2xl font-bold tracking-tight">{card.value}</h3>
        </div>
      ))}
    </div>
  );
}