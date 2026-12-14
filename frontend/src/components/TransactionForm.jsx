import { useState, useEffect } from "react";
import api from "../api/client";

const DEFAULT_CATEGORIES = ["კვება", "ტრანსპორტი", "გართობა", "საცხოვრებელი", "ჯანმრთელობა", "ხელფასი", "სხვა"];

export default function TransactionForm({ existing, onClose, onSaved }) {
  const [amount, setAmount] = useState(existing?.amount ?? "");
  const [category, setCategory] = useState(existing?.category ?? DEFAULT_CATEGORIES[0]);
  const [type, setType] = useState(existing?.type ?? "expense");
  const [date, setDate] = useState(existing?.date ? existing.date.slice(0, 10) : new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState(existing?.description ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!amount || parseFloat(amount) <= 0) {
      setError("თანხა უნდა იყოს დადებითი რიცხვი");
      return;
    }

    setSaving(true);
    const payload = {
      amount: parseFloat(amount),
      category,
      type,
      date: new Date(date).toISOString(),
      description: description || null,
    };

    try {
      if (existing) {
        await api.put(`/transactions/${existing.id}`, payload);
      } else {
        await api.post("/transactions", payload);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.detail || "შენახვა ვერ მოხერხდა");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
      >
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
          {existing ? "ჩანაწერის რედაქტირება" : "ახალი ჩანაწერი"}
        </h2>

        {error && (
          <div className="mb-3 text-sm rounded-lg bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 px-3 py-2">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mb-3">
          <button
            type="button"
            onClick={() => setType("expense")}
            className={`py-2 rounded-lg text-sm font-medium border ${
              type === "expense"
                ? "bg-red-50 dark:bg-red-900/30 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300"
                : "border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400"
            }`}
          >
            ხარჯი
          </button>
          <button
            type="button"
            onClick={() => setType("income")}
            className={`py-2 rounded-lg text-sm font-medium border ${
              type === "income"
                ? "bg-emerald-50 dark:bg-emerald-900/30 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300"
                : "border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400"
            }`}
          >
            შემოსავალი
          </button>
        </div>

        <label className="block text-sm text-slate-600 dark:text-slate-300 mb-1">თანხა (₾)</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full mb-3 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
        />

        <label className="block text-sm text-slate-600 dark:text-slate-300 mb-1">კატეგორია</label>
        <input
          list="categories"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full mb-3 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
        />
        <datalist id="categories">
          {DEFAULT_CATEGORIES.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>

        <label className="block text-sm text-slate-600 dark:text-slate-300 mb-1">თარიღი</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full mb-3 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
        />

        <label className="block text-sm text-slate-600 dark:text-slate-300 mb-1">აღწერა (არასავალდებულო)</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
        />

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300"
          >
            გაუქმება
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 py-2.5 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 disabled:opacity-50"
          >
            {saving ? "ინახება..." : "შენახვა"}
          </button>
        </div>
      </form>
    </div>
  );
}
