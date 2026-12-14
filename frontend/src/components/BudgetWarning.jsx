import { useState } from "react";
import api from "../api/client";

export default function BudgetWarning({ summary, onBudgetUpdated }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(summary.monthly_budget || "");
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await api.put("/budget", { monthly_budget: parseFloat(value) });
      setEditing(false);
      onBudgetUpdated();
    } finally {
      setSaving(false);
    }
  }

  if (editing) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex items-center gap-3">
        <span className="text-sm text-slate-600 dark:text-slate-300">თვიური ბიუჯეტის ლიმიტი (₾)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-32 px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
        />
        <button
          onClick={save}
          disabled={saving || !value}
          className="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-sm hover:bg-brand-700 disabled:opacity-50"
        >
          შენახვა
        </button>
        <button
          onClick={() => setEditing(false)}
          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-sm text-slate-600 dark:text-slate-300"
        >
          გაუქმება
        </button>
      </div>
    );
  }

  if (!summary.monthly_budget) {
    return (
      <button
        onClick={() => setEditing(true)}
        className="text-sm text-brand-600 dark:text-brand-400 underline"
      >
        დააწესეთ თვიური ბიუჯეტის ლიმიტი
      </button>
    );
  }

  return (
    <div
      className={`rounded-2xl p-4 border flex items-center justify-between ${
        summary.budget_exceeded
          ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
      }`}
    >
      <div>
        <p
          className={`text-sm font-medium ${
            summary.budget_exceeded ? "text-red-700 dark:text-red-300" : "text-slate-700 dark:text-slate-200"
          }`}
        >
          {summary.budget_exceeded
            ? `⚠️ ლიმიტი გადაჭარბებულია ${(summary.total_expense - summary.monthly_budget).toFixed(2)} ₾-ით`
            : `დარჩენილია ${summary.budget_remaining.toFixed(2)} ₾ ლიმიტიდან ${summary.monthly_budget} ₾`}
        </p>
        <div className="w-64 max-w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700 mt-2 overflow-hidden">
          <div
            className={`h-full ${summary.budget_exceeded ? "bg-red-500" : "bg-brand-500"}`}
            style={{
              width: `${Math.min(100, (summary.total_expense / summary.monthly_budget) * 100)}%`,
            }}
          />
        </div>
      </div>
      <button
        onClick={() => setEditing(true)}
        className="text-sm text-brand-600 dark:text-brand-400 underline shrink-0 ml-4"
      >
        შეცვლა
      </button>
    </div>
  );
}
