import React, { useState } from 'react';

const EXPENSE_CATS = ['საკვები', 'ტრანსპორტი', 'კომუნალურები', 'გართობა', 'ჯანმრთელობა', 'შოპინგი', 'სხვა'];
const INCOME_CATS = ['ხელფასი', 'ფრილანსი', 'ბონუსი', 'ინვესტიცია', 'საჩუქარი', 'სხვა'];

export default function QuickAddModal({ isOpen, onClose, onSubmit }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATS[0]);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const categories = type === 'expense' ? EXPENSE_CATS : INCOME_CATS;

  const handleTypeSwitch = (nextType) => {
    setType(nextType);
    setCategory(nextType === 'expense' ? EXPENSE_CATS[0] : INCOME_CATS[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!Number(amount)) return;
    setLoading(true);
    try {
      await onSubmit({
        type,
        amount: parseFloat(amount),
        category,
        description: description.trim() || category,
        date,
      });
      setAmount('');
      setDescription('');
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md glass-card rounded-3xl p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">ახალი ტრანზაქცია</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 flex items-center justify-center text-sm"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => handleTypeSwitch('expense')}
            className={`py-2.5 rounded-xl text-sm font-semibold transition-all ${
              type === 'expense'
                ? 'bg-rose-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            ხარჯი
          </button>
          <button
            type="button"
            onClick={() => handleTypeSwitch('income')}
            className={`py-2.5 rounded-xl text-sm font-semibold transition-all ${
              type === 'income'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            შემოსავალი
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">თანხა (₾)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-3 text-xl font-bold rounded-2xl bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">კატეგორია</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">თარიღი</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">აღწერა</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="მაგ: სუპერმარკეტი, კაფე..."
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold shadow-lg shadow-indigo-500/25 disabled:opacity-60 transition-all"
          >
            {loading ? 'ინახება...' : 'შენახვა'}
          </button>
        </form>
      </div>
    </div>
  );
}