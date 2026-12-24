import React, { useState, useEffect } from 'react';

const DEFAULT_GOALS = [
  { id: 1, title: 'საგანგებო ფონდი', target: 5000, saved: 2150, icon: '🛡️' },
  { id: 2, title: 'მოგზაურობა', target: 3000, saved: 900, icon: '✈️' },
];

export default function SavingsGoals() {
  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem('finflow_goals');
      return saved ? JSON.parse(saved) : DEFAULT_GOALS;
    } catch {
      return DEFAULT_GOALS;
    }
  });
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');

  useEffect(() => {
    localStorage.setItem('finflow_goals', JSON.stringify(goals));
  }, [goals]);

  const addGoal = (e) => {
    e.preventDefault();
    if (!title.trim() || !Number(target)) return;
    setGoals((prev) => [
      ...prev,
      { id: Date.now(), title: title.trim(), target: Number(target), saved: 0, icon: '🎯' },
    ]);
    setTitle('');
    setTarget('');
  };

  const topUp = (id, amount) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, saved: Math.max(0, g.saved + amount) } : g))
    );
  };

  const removeGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <form onSubmit={addGoal} className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="მიზნის დასახელება (მაგ: ახალი ლეპტოპი)"
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
        <input
          type="number"
          min="1"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="მიზნობრივი თანხა (₾)"
          className="w-full sm:w-48 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
        >
          + მიზნის დამატება
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
          return (
            <div key={goal.id} className="glass-card rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-xl">
                    {goal.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-base">{goal.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {goal.saved.toFixed(0)} ₾ / {goal.target.toFixed(0)} ₾
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeGoal(goal.id)}
                  className="text-slate-400 hover:text-rose-500 text-sm px-2 py-1"
                  title="წაშლა"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      pct >= 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-violet-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-indigo-600 dark:text-indigo-400">{pct}% შესრულებული</span>
                  <span className="text-slate-400">
                    დარჩა {Math.max(0, goal.target - goal.saved).toFixed(0)} ₾
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => topUp(goal.id, 100)}
                  className="flex-1 py-2 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 transition-colors"
                >
                  +100 ₾
                </button>
                <button
                  onClick={() => topUp(goal.id, 500)}
                  className="flex-1 py-2 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-100 transition-colors"
                >
                  +500 ₾
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}