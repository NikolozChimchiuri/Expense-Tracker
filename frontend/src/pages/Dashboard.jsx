import { useState, useEffect, useCallback } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext.jsx";
import StatCards from "../components/StatCards.jsx";
import ExpensePieChart from "../components/ExpensePieChart.jsx";
import BudgetWarning from "../components/BudgetWarning.jsx";
import TransactionForm from "../components/TransactionForm.jsx";
import TransactionList from "../components/TransactionList.jsx";
import DarkModeToggle from "../components/DarkModeToggle.jsx";

const MONTHS = [
  "იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი",
  "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი",
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const now = new Date();

  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [categoryFilter, setCategoryFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [summaryRes, txRes] = await Promise.all([
        api.get("/transactions/summary", { params: { month, year } }),
        api.get("/transactions", {
          params: {
            month,
            year,
            category: categoryFilter || undefined,
            type: typeFilter || undefined,
          },
        }),
      ]);
      setSummary(summaryRes.data);
      setTransactions(txRes.data);
    } catch (err) {
      setError("მონაცემების ჩატვირთვა ვერ მოხერხდა");
    } finally {
      setLoading(false);
    }
  }, [month, year, categoryFilter, typeFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleDelete(id) {
    if (!confirm("წავშალო ეს ჩანაწერი?")) return;
    await api.delete(`/transactions/${id}`);
    loadData();
  }

  async function handleExportCsv() {
    const res = await api.get("/transactions/export/csv", { responseType: "blob" });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  }

  const categories = [...new Set(transactions.map((t) => t.category))];
  const years = [now.getFullYear(), now.getFullYear() - 1, now.getFullYear() - 2];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-16">
      <header className="border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-slate-800 dark:text-white">ბიუჯეტის მენეჯერი</h1>
            <p className="text-xs text-slate-400 dark:text-slate-500">{user?.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <DarkModeToggle />
            <button
              onClick={logout}
              className="text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300"
            >
              გასვლა
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-6 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm"
          >
            {MONTHS.map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm"
          >
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm"
          >
            <option value="">ყველა ტიპი</option>
            <option value="expense">ხარჯი</option>
            <option value="income">შემოსავალი</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm"
          >
            <option value="">ყველა კატეგორია</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <div className="flex-1" />

          <button
            onClick={handleExportCsv}
            className="text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300"
          >
            CSV ექსპორტი
          </button>
          <button
            onClick={() => {
              setEditingTx(null);
              setFormOpen(true);
            }}
            className="text-sm px-4 py-2 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700"
          >
            + ახალი ჩანაწერი
          </button>
        </div>

        {error && (
          <div className="text-sm rounded-lg bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 px-3 py-2">
            {error}
          </div>
        )}

        {loading || !summary ? (
          <div className="text-slate-400 dark:text-slate-500 text-sm">იტვირთება...</div>
        ) : (
          <>
            <StatCards summary={summary} />
            <BudgetWarning summary={summary} onBudgetUpdated={loadData} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ExpensePieChart byCategory={summary.by_category} />
              <TransactionList
                transactions={transactions}
                onEdit={(t) => {
                  setEditingTx(t);
                  setFormOpen(true);
                }}
                onDelete={handleDelete}
              />
            </div>
          </>
        )}
      </main>

      {formOpen && (
        <TransactionForm
          existing={editingTx}
          onClose={() => setFormOpen(false)}
          onSaved={() => {
            setFormOpen(false);
            loadData();
          }}
        />
      )}
    </div>
  );
}
