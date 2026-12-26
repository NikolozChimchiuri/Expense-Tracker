import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import AuthShell from "../components/AuthShell";

const CATEGORIES = [
  "საკვები",
  "ტრანსპორტი",
  "კომუნალური",
  "გართობა",
  "ჯანმრთელობა",
  "შოპინგი",
  "ხელფასი",
  "ბონუსი",
  "სხვა",
];

function formatMoney(value) {
  const num = Number(value || 0);
  return `₾ ${num.toLocaleString("ka-GE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

/* ===========================
   1. DASHBOARD PAGE
=========================== */
export function DashboardPage() {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [txRes, bgRes, glRes] = await Promise.allSettled([
        api.get("/transactions"),
        api.get("/budget"),
        api.get("/goals"),
      ]);
      if (txRes.status === "fulfilled") {
        setTransactions(Array.isArray(txRes.value.data) ? txRes.value.data : []);
      }
      if (bgRes.status === "fulfilled") {
        setBudgets(Array.isArray(bgRes.value.data) ? bgRes.value.data : []);
      }
      if (glRes.status === "fulfilled") {
        setGoals(Array.isArray(glRes.value.data) ? glRes.value.data : []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);
    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  const recentTx = useMemo(() => {
    return [...transactions]
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
      .slice(0, 6);
  }, [transactions]);

  return (
    <div className="space-y-6 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">მთავარი პანელი</h1>
          <p className="text-sm text-gray-400">
            თქვენი ფინანსური სურათი რეალურ დროში
          </p>
        </div>
        <Link
          to="/transactions"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 px-4 py-2.5 text-sm font-semibold shadow-lg shadow-violet-600/20 transition"
        >
          + ახალი ტრანზაქცია
        </Link>
      </div>

      {/* KPI ბარათები */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-white/10 bg-[#121629] p-5">
          <p className="text-xs text-gray-400 mb-1">საერთო ბალანსი</p>
          <p className="text-2xl font-bold text-white">
            {loading ? "..." : formatMoney(stats.balance)}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-500/20 bg-[#121629] p-5">
          <p className="text-xs text-emerald-400/80 mb-1">შემოსავალი</p>
          <p className="text-2xl font-bold text-emerald-400">
            {loading ? "..." : formatMoney(stats.income)}
          </p>
        </div>
        <div className="rounded-2xl border border-rose-500/20 bg-[#121629] p-5">
          <p className="text-xs text-rose-400/80 mb-1">ხარჯი</p>
          <p className="text-2xl font-bold text-rose-400">
            {loading ? "..." : formatMoney(stats.expense)}
          </p>
        </div>
      </div>

      {/* ბოლო ტრანზაქციები და მიზნები */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#121629] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">ბოლო ტრანზაქციები</h2>
            <Link
              to="/transactions"
              className="text-xs text-violet-400 hover:underline"
            >
              ყველას ნახვა
            </Link>
          </div>
          {recentTx.length === 0 ? (
            <p className="text-sm text-gray-500 py-6 text-center">
              ტრანზაქციები ჯერ არ არის დამატებული.
            </p>
          ) : (
            <div className="divide-y divide-white/5">
              {recentTx.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-white">{t.title}</p>
                    <p className="text-xs text-gray-400">
                      {t.category} • {t.date}
                    </p>
                  </div>
                  <span
                    className={`font-semibold ${
                      t.type === "income" ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatMoney(t.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#121629] p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold">ბიუჯეტები</h2>
              <Link to="/budget" className="text-xs text-violet-400 hover:underline">
                მართვა
              </Link>
            </div>
            {budgets.length === 0 ? (
              <p className="text-xs text-gray-500">ლიმიტები არ არის დამატებული.</p>
            ) : (
              <div className="space-y-3">
                {budgets.slice(0, 3).map((b) => {
                  const pct = Math.min(100, Math.round(b.percent_used || 0));
                  return (
                    <div key={b.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-300">{b.category}</span>
                        <span className="text-gray-400">{pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            pct >= 90 ? "bg-rose-500" : "bg-violet-500"
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#121629] p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold">მიზნები</h2>
              <Link to="/goals" className="text-xs text-violet-400 hover:underline">
                მართვა
              </Link>
            </div>
            {goals.length === 0 ? (
              <p className="text-xs text-gray-500">მიზნები ჯერ არ გაქვთ.</p>
            ) : (
              <div className="space-y-3">
                {goals.slice(0, 3).map((g) => {
                  const pct = Math.min(100, Math.round(g.percent_complete || 0));
                  return (
                    <div key={g.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-300">{g.title}</span>
                        <span className="text-emerald-400">{pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===========================
   2. TRANSACTIONS PAGE
=========================== */
export function TransactionsPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: CATEGORIES[0],
    payment_method: "card",
    date: getToday(),
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      const res = await api.get("/transactions");
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError("ტრანზაქციების ჩატვირთვა ვერ მოხერხდა.");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/transactions", {
        ...form,
        amount: parseFloat(form.amount),
      });
      setForm({
        title: "",
        amount: "",
        type: "expense",
        category: CATEGORIES[0],
        payment_method: "card",
        date: getToday(),
        notes: "",
      });
      await fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.detail || "ტრანზაქცია ვერ დაემატა.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError("წაშლა ვერ მოხერხდა.");
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (t) =>
        (t.title || "").toLowerCase().includes(q) ||
        (t.category || "").toLowerCase().includes(q)
    );
  }, [items, search]);

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">ტრანზაქციები</h1>
        <p className="text-sm text-gray-400">
          დაამატე, გაფილტრე და მართე შემოსავლები და ხარჯები
        </p>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-white/10 bg-[#121629] p-5 grid grid-cols-1 md:grid-cols-6 gap-3"
      >
        <input
          type="text"
          placeholder="დასახელება"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="md:col-span-2 rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
        />
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="თანხა"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
        >
          <option value="expense">ხარჯი</option>
          <option value="income">შემოსავალი</option>
        </select>
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="md:col-span-6 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 py-2.5 text-sm font-semibold transition"
        >
          {loading ? "ემატება..." : "+ ტრანზაქციის დამატება"}
        </button>
      </form>

      <div className="rounded-2xl border border-white/10 bg-[#121629] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-semibold">ისტორია ({filtered.length})</h2>
          <input
            type="text"
            placeholder="ძებნა დასახელებით ან კატეგორიით..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-gray-400">
                <th className="py-2 pr-4">დასახელება</th>
                <th className="py-2 pr-4">კატეგორია</th>
                <th className="py-2 pr-4">თარიღი</th>
                <th className="py-2 pr-4">თანხა</th>
                <th className="py-2 text-right">მოქმედება</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-medium">{t.title}</td>
                  <td className="py-3 pr-4 text-gray-300">{t.category}</td>
                  <td className="py-3 pr-4 text-gray-400">{t.date}</td>
                  <td
                    className={`py-3 pr-4 font-semibold ${
                      t.type === "income" ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatMoney(t.amount)}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="text-xs text-rose-400 hover:text-rose-300"
                    >
                      წაშლა
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-gray-500">
                    ჩანაწერები არ მოიძებნა.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ===========================
   3. BUDGET PAGE
=========================== */
export function BudgetPage() {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({
    category: CATEGORIES[0],
    limit_amount: "",
    month: getCurrentMonth(),
  });
  const [loading, setLoading] = useState(false);

  const loadBudgets = async () => {
    try {
      const res = await api.get("/budget");
      setBudgets(Array.isArray(res.data) ? res.data : []);
    } catch {
      setBudgets([]);
    }
  };

  useEffect(() => {
    loadBudgets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/budget", {
        category: form.category,
        limit_amount: parseFloat(form.limit_amount),
        month: form.month,
      });
      setForm({ ...form, limit_amount: "" });
      await loadBudgets();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">ბიუჯეტი</h1>
        <p className="text-sm text-gray-400">
          განსაზღვრე ყოველთვიური ლიმიტები კატეგორიების მიხედვით
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#121629] p-5 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="ლიმიტის თანხა"
          value={form.limit_amount}
          onChange={(e) => setForm({ ...form, limit_amount: e.target.value })}
          required
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
        />
        <input
          type="month"
          value={form.month}
          onChange={(e) => setForm({ ...form, month: e.target.value })}
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 py-2.5 text-sm font-semibold transition"
        >
          {loading ? "ინახება..." : "ლიმიტის დამატება"}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {budgets.map((b) => {
          const pct = Math.min(100, Math.round(b.percent_used || 0));
          return (
            <div
              key={b.id}
              className="rounded-2xl border border-white/10 bg-[#121629] p-5 space-y-3"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{b.category}</h3>
                <span className="text-xs text-gray-400">{b.month}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">
                  დახარჯული: {formatMoney(b.spent_amount)}
                </span>
                <span className="text-white font-medium">
                  {formatMoney(b.limit_amount)}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    pct >= 90 ? "bg-rose-500" : "bg-violet-500"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs text-right text-gray-400">{pct}% გამოყენებული</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ===========================
   4. GOALS PAGE
=========================== */
export function GoalsPage() {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({
    title: "",
    target_amount: "",
    saved_amount: "0",
    deadline: "",
  });
  const [loading, setLoading] = useState(false);

  const loadGoals = async () => {
    try {
      const res = await api.get("/goals");
      setGoals(Array.isArray(res.data) ? res.data : []);
    } catch {
      setGoals([]);
    }
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/goals", {
        title: form.title,
        target_amount: parseFloat(form.target_amount),
        saved_amount: parseFloat(form.saved_amount || "0"),
        deadline: form.deadline || null,
      });
      setForm({ title: "", target_amount: "", saved_amount: "0", deadline: "" });
      await loadGoals();
    } finally {
      setLoading(false);
    }
  };

  const handleTopUp = async (id, amount) => {
    try {
      await api.post(`/goals/${id}/top-up`, { amount });
      await loadGoals();
    } catch {
      // noop
    }
  };

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">დანაზოგის მიზნები</h1>
        <p className="text-sm text-gray-400">
          დააგროვე თანხა შენი მომავალი გეგმებისთვის
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-white/10 bg-[#121629] p-5 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <input
          type="text"
          placeholder="მიზნის სახელი"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
        />
        <input
          type="number"
          step="0.01"
          min="1"
          placeholder="სამიზნე თანხა"
          value={form.target_amount}
          onChange={(e) => setForm({ ...form, target_amount: e.target.value })}
          required
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
        />
        <input
          type="date"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 py-2.5 text-sm font-semibold transition"
        >
          {loading ? "იქმნება..." : "+ მიზნის დამატება"}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round(g.percent_complete || 0));
          return (
            <div
              key={g.id}
              className="rounded-2xl border border-white/10 bg-[#121629] p-5 space-y-3"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{g.title}</h3>
                <span className="text-xs text-emerald-400 font-semibold">{pct}%</span>
              </div>
              <p className="text-sm text-gray-400">
                {formatMoney(g.saved_amount)} / {formatMoney(g.target_amount)}
              </p>
              <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => handleTopUp(g.id, 50)}
                  className="flex-1 rounded-lg bg-white/5 hover:bg-white/10 py-1.5 text-xs font-medium transition"
                >
                  + ₾50
                </button>
                <button
                  onClick={() => handleTopUp(g.id, 100)}
                  className="flex-1 rounded-lg bg-white/5 hover:bg-white/10 py-1.5 text-xs font-medium transition"
                >
                  + ₾100
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ===========================
   5. SETTINGS PAGE
=========================== */
export function SettingsPage() {
  const [prefs, setPrefs] = useState({
    currency: "GEL",
    language: "ka",
    theme: "dark",
    notifications_enabled: true,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api
      .get("/platform/preferences")
      .then((res) => {
        if (res.data) setPrefs((prev) => ({ ...prev, ...res.data }));
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaved(false);
    try {
      await api.put("/platform/preferences", prefs);
      setSaved(true);
    } catch {
      // noop
    }
  };

  return (
    <div className="max-w-xl space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">პარამეტრები</h1>
        <p className="text-sm text-gray-400">მართე ანგარიშის და ინტერფეისის პარამეტრები</p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-white/10 bg-[#121629] p-6 space-y-4"
      >
        <div>
          <label className="block text-xs text-gray-400 mb-1.5">ვალუტა</label>
          <select
            value={prefs.currency}
            onChange={(e) => setPrefs({ ...prefs, currency: e.target.value })}
            className="w-full rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
          >
            <option value="GEL">GEL (₾)</option>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
          </select>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-gray-300">შეტყობინებები</span>
          <input
            type="checkbox"
            checked={Boolean(prefs.notifications_enabled)}
            onChange={(e) =>
              setPrefs({ ...prefs, notifications_enabled: e.target.checked })
            }
            className="h-4 w-4 accent-violet-600"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-violet-600 hover:bg-violet-500 py-2.5 text-sm font-semibold transition"
        >
          შენახვა
        </button>

        {saved && (
          <p className="text-xs text-emerald-400 text-center">
            პარამეტრები წარმატებით შეინახა!
          </p>
        )}
      </form>
    </div>
  );
}

/* ===========================
   6. LOGIN PAGE (AuthShell)
=========================== */
export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });
      if (res.data?.access_token) {
        localStorage.setItem("token", res.data.access_token);
        if (res.data?.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }
        window.location.href = "/";
      }
    } catch (err) {
      setError(
        err.response?.data?.detail || "ელ-ფოსტა ან პაროლი არასწორია."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="მოგესალმები"
      subtitle="შედი შენს ანგარიშზე ფინანსების სამართავად"
      footer={
        <>
          არ გაქვთ ანგარიში?{" "}
          <Link
            to="/register"
            className="text-violet-400 hover:text-violet-300 font-medium hover:underline"
          >
            რეგისტრაცია
          </Link>
        </>
      }
    >
      {error && (
        <div className="mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            ელ-ფოსტა
          </label>
          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl bg-[#0b0d17] border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            პაროლი
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="თქვენი პაროლი"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl bg-[#0b0d17] border border-white/10 px-4 py-3 pr-16 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white transition"
            >
              {showPassword ? "დამალვა" : "ჩვენება"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 transition-all py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 mt-2"
        >
          {loading ? "შესვლა..." : "შესვლა"}
        </button>
      </form>
    </AuthShell>
  );
}

/* ===========================
   7. REGISTER PAGE (AuthShell)
=========================== */
export function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/register", {
        full_name: fullName.trim(),
        email: email.trim(),
        password,
      });
      const res = await api.post("/auth/login", {
        email: email.trim(),
        password,
      });
      if (res.data?.access_token) {
        localStorage.setItem("token", res.data.access_token);
        if (res.data?.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }
        window.location.href = "/";
      }
    } catch (err) {
      setError(
        err.response?.data?.detail || "რეგისტრაცია ვერ მოხერხდა. სცადეთ თავიდან."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="შექმენი ანგარიში"
      subtitle="დაიწყე შენი ფინანსების კონტროლი სულ რაღაც 1 წუთში"
      footer={
        <>
          უკვე გაქვთ ანგარიში?{" "}
          <Link
            to="/login"
            className="text-violet-400 hover:text-violet-300 font-medium hover:underline"
          >
            შესვლა
          </Link>
        </>
      }
    >
      {error && (
        <div className="mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            სახელი და გვარი
          </label>
          <input
            type="text"
            placeholder="მაგ. გიორგი ბერიძე"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="w-full rounded-xl bg-[#0b0d17] border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            ელ-ფოსტა
          </label>
          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl bg-[#0b0d17] border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            პაროლი
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="მინიმუმ 6 სიმბოლო"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
              className="w-full rounded-xl bg-[#0b0d17] border border-white/10 px-4 py-3 pr-16 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white transition"
            >
              {showPassword ? "დამალვა" : "ჩვენება"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 transition-all py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 mt-2"
        >
          {loading ? "ანგარიში იქმნება..." : "რეგისტრაცია"}
        </button>
      </form>
    </AuthShell>
  );
}
export function AnalyticsPage() {
  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-2">Analytics</h1>
      <p className="text-gray-400">
        Your financial analytics and spending trends will appear here.
      </p>
    </div>
  );
}