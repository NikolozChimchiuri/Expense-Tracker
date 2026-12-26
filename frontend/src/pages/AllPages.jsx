import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import AuthShell from "../components/AuthShell";
import { useLanguage } from "../context/LanguageContext";

const TEXT = {
  en: {
    categories: [
      "Food",
      "Transport",
      "Utilities",
      "Entertainment",
      "Health",
      "Shopping",
      "Salary",
      "Bonus",
      "Other",
    ],
    dashboard: {
      title: "Dashboard",
      subtitle: "Your financial overview in real time",
      newTransaction: "+ New Transaction",
      totalBalance: "Total Balance",
      income: "Income",
      expense: "Expense",
      recentTransactions: "Recent Transactions",
      viewAll: "View all",
      noTransactions: "No transactions added yet.",
      budgets: "Budgets",
      manage: "Manage",
      noBudgets: "No limits added yet.",
      goals: "Goals",
      noGoals: "No goals added yet.",
    },
    transactions: {
      title: "Transactions",
      subtitle: "Add, filter, and manage your income and expenses",
      loadError: "Failed to load transactions.",
      addError: "Failed to add transaction.",
      deleteError: "Failed to delete transaction.",
      namePlaceholder: "Title",
      amountPlaceholder: "Amount",
      expense: "Expense",
      income: "Income",
      addBtn: "+ Add Transaction",
      adding: "Adding...",
      history: "History",
      searchPlaceholder: "Search by title or category...",
      colTitle: "Title",
      colCategory: "Category",
      colDate: "Date",
      colAmount: "Amount",
      colAction: "Action",
      delete: "Delete",
      empty: "No records found.",
    },
    budget: {
      title: "Budgets",
      subtitle: "Set monthly limits by category",
      limitPlaceholder: "Limit amount",
      addBtn: "Add Limit",
      saving: "Saving...",
      spent: "Spent",
      used: "used",
    },
    goals: {
      title: "Savings Goals",
      subtitle: "Save money for your future plans",
      namePlaceholder: "Goal name",
      targetPlaceholder: "Target amount",
      addBtn: "+ Add Goal",
      creating: "Creating...",
    },
    settings: {
      title: "Settings",
      subtitle: "Manage your account and interface preferences",
      currency: "Currency",
      notifications: "Notifications",
      saveBtn: "Save",
      savedMsg: "Settings saved successfully!",
    },
    auth: {
      loginTitle: "Welcome back",
      loginSubtitle: "Sign in to your account to continue",
      registerTitle: "Create an account",
      registerSubtitle: "Start controlling your finances in just 1 minute",
      fullName: "Full name",
      fullNamePlaceholder: "Enter your full name",
      email: "Email",
      password: "Password",
      passwordPlaceholder: "Minimum 6 characters",
      show: "Show",
      hide: "Hide",
      loginBtn: "Sign in",
      loggingIn: "Signing in...",
      registerBtn: "Sign up",
      registering: "Creating account...",
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?",
      registerLink: "Sign up",
      loginLink: "Sign in",
      invalidCredentials: "Invalid email or password.",
      registerError: "Registration failed. Please try again.",
    },
    analytics: {
      title: "Analytics",
      subtitle: "Your financial analytics and spending trends will appear here.",
    },
    module: {
      defaultTitle: "Module",
      defaultDesc: "This module is ready.",
    },
    notFound: {
      title: "Page Not Found",
      desc: "The page you are looking for does not exist.",
      goHome: "Go Home",
    },
  },
  ka: {
    categories: [
      "საკვები",
      "ტრანსპორტი",
      "კომუნალური",
      "გართობა",
      "ჯანმრთელობა",
      "შოპინგი",
      "ხელფასი",
      "ბონუსი",
      "სხვა",
    ],
    dashboard: {
      title: "მთავარი პანელი",
      subtitle: "თქვენი ფინანსური სურათი რეალურ დროში",
      newTransaction: "+ ახალი ტრანზაქცია",
      totalBalance: "საერთო ბალანსი",
      income: "შემოსავალი",
      expense: "ხარჯი",
      recentTransactions: "ბოლო ტრანზაქციები",
      viewAll: "ყველას ნახვა",
      noTransactions: "ტრანზაქციები ჯერ არ არის დამატებული.",
      budgets: "ბიუჯეტები",
      manage: "მართვა",
      noBudgets: "ლიმიტები არ არის დამატებული.",
      goals: "მიზნები",
      noGoals: "მიზნები ჯერ არ გაქვთ.",
    },
    transactions: {
      title: "ტრანზაქციები",
      subtitle: "დაამატე, გაფილტრე და მართე შემოსავლები და ხარჯები",
      loadError: "ტრანზაქციების ჩატვირთვა ვერ მოხერხდა.",
      addError: "ტრანზაქცია ვერ დაემატა.",
      deleteError: "წაშლა ვერ მოხერხდა.",
      namePlaceholder: "დასახელება",
      amountPlaceholder: "თანხა",
      expense: "ხარჯი",
      income: "შემოსავალი",
      addBtn: "+ ტრანზაქციის დამატება",
      adding: "ემატება...",
      history: "ისტორია",
      searchPlaceholder: "ძებნა დასახელებით ან კატეგორიით...",
      colTitle: "დასახელება",
      colCategory: "კატეგორია",
      colDate: "თარიღი",
      colAmount: "თანხა",
      colAction: "მოქმედება",
      delete: "წაშლა",
      empty: "ჩანაწერები არ მოიძებნა.",
    },
    budget: {
      title: "ბიუჯეტი",
      subtitle: "განსაზღვრე ყოველთვიური ლიმიტები კატეგორიების მიხედვით",
      limitPlaceholder: "ლიმიტის თანხა",
      addBtn: "ლიმიტის დამატება",
      saving: "ინახება...",
      spent: "დახარჯული",
      used: "გამოყენებული",
    },
    goals: {
      title: "დანაზოგის მიზნები",
      subtitle: "დააგროვე თანხა შენი მომავალი გეგმებისთვის",
      namePlaceholder: "მიზნის სახელი",
      targetPlaceholder: "სამიზნე თანხა",
      addBtn: "+ მიზნის დამატება",
      creating: "იქმნება...",
    },
    settings: {
      title: "პარამეტრები",
      subtitle: "მართე ანგარიშის და ინტერფეისის პარამეტრები",
      currency: "ვალუტა",
      notifications: "შეტყობინებები",
      saveBtn: "შენახვა",
      savedMsg: "პარამეტრები წარმატებით შეინახა!",
    },
    auth: {
      loginTitle: "მოგესალმებით",
      loginSubtitle: "შედით თქვენს ანგარიშში გასაგრძელებლად",
      registerTitle: "შექმენი ანგარიში",
      registerSubtitle: "დაიწყე შენი ფინანსების კონტროლი სულ რაღაც 1 წუთში",
      fullName: "სახელი და გვარი",
      fullNamePlaceholder: "შეიყვანეთ სახელი და გვარი",
      email: "ელ-ფოსტა",
      password: "პაროლი",
      passwordPlaceholder: "მინიმუმ 6 სიმბოლო",
      show: "ჩვენება",
      hide: "დამალვა",
      loginBtn: "შესვლა",
      loggingIn: "შესვლა...",
      registerBtn: "რეგისტრაცია",
      registering: "იქმნება ანგარიში...",
      noAccount: "არ გაქვთ ანგარიში?",
      hasAccount: "უკვე გაქვთ ანგარიში?",
      registerLink: "რეგისტრაცია",
      loginLink: "შესვლა",
      invalidCredentials: "ელ-ფოსტა ან პაროლი არასწორია.",
      registerError: "რეგისტრაცია ვერ მოხერხდა. სცადეთ თავიდან.",
    },
    analytics: {
      title: "ანალიტიკა",
      subtitle: "თქვენი ფინანსური ანალიტიკა და ხარჯების ტენდენციები.",
    },
    module: {
      defaultTitle: "მოდული",
      defaultDesc: "ეს მოდული მზადაა.",
    },
    notFound: {
      title: "გვერდი ვერ მოიძებნა",
      desc: "მოთხოვნილი გვერდი არ არსებობს.",
      goHome: "მთავარზე დაბრუნება",
    },
  },
};

function usePageLang() {
  const ctx = useLanguage() || {};
  const rawLang = ctx.lang || ctx.language || "en";
  const lang = String(rawLang).toLowerCase() === "ka" ? "ka" : "en";
  return {
    lang,
    setLang: ctx.setLang || ctx.setLanguage || (() => {}),
    toggleLanguage: ctx.toggleLanguage || (() => {}),
    d: TEXT[lang],
  };
}

function formatMoney(value, lang) {
  const num = Number(value || 0);
  return `₾ ${num.toLocaleString(lang === "en" ? "en-US" : "ka-GE", {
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

export function DashboardPage() {
  const { lang, d } = usePageLang();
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
      .filter((tx) => tx.type === "income")
      .reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
    const expense = transactions
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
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
          <h1 className="text-2xl font-bold tracking-tight">
            {d.dashboard.title}
          </h1>
          <p className="text-sm text-gray-400">{d.dashboard.subtitle}</p>
        </div>
        <Link
          to="/transactions"
          className="inline-flex items-center justify-center rounded-xl bg-violet-600/80 hover:bg-violet-600 border border-violet-400/20 px-4 py-2.5 text-sm font-medium shadow-sm transition"
        >
          {d.dashboard.newTransaction}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-white/10 bg-[#121629] p-5">
          <p className="text-xs text-gray-400 mb-1">
            {d.dashboard.totalBalance}
          </p>
          <p className="text-2xl font-bold text-white">
            {loading ? "..." : formatMoney(stats.balance, lang)}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-500/20 bg-[#121629] p-5">
          <p className="text-xs text-emerald-400/80 mb-1">
            {d.dashboard.income}
          </p>
          <p className="text-2xl font-bold text-emerald-400">
            {loading ? "..." : formatMoney(stats.income, lang)}
          </p>
        </div>
        <div className="rounded-2xl border border-rose-500/20 bg-[#121629] p-5">
          <p className="text-xs text-rose-400/80 mb-1">{d.dashboard.expense}</p>
          <p className="text-2xl font-bold text-rose-400">
            {loading ? "..." : formatMoney(stats.expense, lang)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#121629] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">
              {d.dashboard.recentTransactions}
            </h2>
            <Link
              to="/transactions"
              className="text-xs text-violet-400 hover:underline"
            >
              {d.dashboard.viewAll}
            </Link>
          </div>
          {recentTx.length === 0 ? (
            <p className="text-sm text-gray-500 py-6 text-center">
              {d.dashboard.noTransactions}
            </p>
          ) : (
            <div className="divide-y divide-white/5">
              {recentTx.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-white">{tx.title}</p>
                    <p className="text-xs text-gray-400">
                      {tx.category} • {tx.date}
                    </p>
                  </div>
                  <span
                    className={`font-semibold ${
                      tx.type === "income"
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    {tx.type === "income" ? "+" : "-"}
                    {formatMoney(tx.amount, lang)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#121629] p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold">{d.dashboard.budgets}</h2>
              <Link
                to="/budget"
                className="text-xs text-violet-400 hover:underline"
              >
                {d.dashboard.manage}
              </Link>
            </div>
            {budgets.length === 0 ? (
              <p className="text-xs text-gray-500">{d.dashboard.noBudgets}</p>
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
              <h2 className="text-base font-semibold">{d.dashboard.goals}</h2>
              <Link
                to="/goals"
                className="text-xs text-violet-400 hover:underline"
              >
                {d.dashboard.manage}
              </Link>
            </div>
            {goals.length === 0 ? (
              <p className="text-xs text-gray-500">{d.dashboard.noGoals}</p>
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

export function TransactionsPage() {
  const { lang, d } = usePageLang();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: d.categories[0],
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
      setError(d.transactions.loadError);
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
        category: d.categories[0],
        payment_method: "card",
        date: getToday(),
        notes: "",
      });
      await fetchTransactions();
    } catch (err) {
      setError(err.response?.data?.detail || d.transactions.addError);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError(d.transactions.deleteError);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (tx) =>
        (tx.title || "").toLowerCase().includes(q) ||
        (tx.category || "").toLowerCase().includes(q)
    );
  }, [items, search]);

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">{d.transactions.title}</h1>
        <p className="text-sm text-gray-400">{d.transactions.subtitle}</p>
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
          placeholder={d.transactions.namePlaceholder}
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="md:col-span-2 rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
        />
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder={d.transactions.amountPlaceholder}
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
          <option value="expense">{d.transactions.expense}</option>
          <option value="income">{d.transactions.income}</option>
        </select>
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
        >
          {d.categories.map((c) => (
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
          className="md:col-span-6 rounded-xl bg-violet-600/80 hover:bg-violet-600 disabled:opacity-50 border border-violet-400/20 py-2.5 text-sm font-medium transition"
        >
          {loading ? d.transactions.adding : d.transactions.addBtn}
        </button>
      </form>

      <div className="rounded-2xl border border-white/10 bg-[#121629] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-semibold">
            {d.transactions.history} ({filtered.length})
          </h2>
          <input
            type="text"
            placeholder={d.transactions.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-gray-400">
                <th className="py-2 pr-4">{d.transactions.colTitle}</th>
                <th className="py-2 pr-4">{d.transactions.colCategory}</th>
                <th className="py-2 pr-4">{d.transactions.colDate}</th>
                <th className="py-2 pr-4">{d.transactions.colAmount}</th>
                <th className="py-2 text-right">{d.transactions.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-medium">{tx.title}</td>
                  <td className="py-3 pr-4 text-gray-300">{tx.category}</td>
                  <td className="py-3 pr-4 text-gray-400">{tx.date}</td>
                  <td
                    className={`py-3 pr-4 font-semibold ${
                      tx.type === "income"
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    {tx.type === "income" ? "+" : "-"}
                    {formatMoney(tx.amount, lang)}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => handleDelete(tx.id)}
                      className="text-xs text-rose-400 hover:text-rose-300"
                    >
                      {d.transactions.delete}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-gray-500">
                    {d.transactions.empty}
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

export function BudgetPage() {
  const { lang, d } = usePageLang();
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({
    category: d.categories[0],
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
        <h1 className="text-2xl font-bold">{d.budget.title}</h1>
        <p className="text-sm text-gray-400">{d.budget.subtitle}</p>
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
          {d.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder={d.budget.limitPlaceholder}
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
          className="rounded-xl bg-violet-600/80 hover:bg-violet-600 disabled:opacity-50 border border-violet-400/20 py-2.5 text-sm font-medium transition"
        >
          {loading ? d.budget.saving : d.budget.addBtn}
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
                  {d.budget.spent}: {formatMoney(b.spent_amount, lang)}
                </span>
                <span className="text-white font-medium">
                  {formatMoney(b.limit_amount, lang)}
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
              <p className="text-xs text-right text-gray-400">
                {pct}% {d.budget.used}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function GoalsPage() {
  const { lang, d } = usePageLang();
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
    } catch {}
  };

  return (
    <div className="space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">{d.goals.title}</h1>
        <p className="text-sm text-gray-400">{d.goals.subtitle}</p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-white/10 bg-[#121629] p-5 grid grid-cols-1 md:grid-cols-4 gap-3"
      >
        <input
          type="text"
          placeholder={d.goals.namePlaceholder}
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="rounded-xl bg-[#0b0d17] border border-white/10 px-3 py-2.5 text-sm text-white"
        />
        <input
          type="number"
          step="0.01"
          min="1"
          placeholder={d.goals.targetPlaceholder}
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
          className="rounded-xl bg-emerald-600/80 hover:bg-emerald-600 disabled:opacity-50 py-2.5 text-sm font-medium transition"
        >
          {loading ? d.goals.creating : d.goals.addBtn}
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
                <span className="text-xs text-emerald-400 font-semibold">
                  {pct}%
                </span>
              </div>
              <p className="text-sm text-gray-400">
                {formatMoney(g.saved_amount, lang)} /{" "}
                {formatMoney(g.target_amount, lang)}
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

export function SettingsPage() {
  const { lang, d } = usePageLang();
  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem("app_prefs");
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      currency: "GEL",
      language: lang,
      theme: "dark",
      notifications_enabled: true,
    };
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(false);
    localStorage.setItem(
      "app_prefs",
      JSON.stringify({ ...prefs, language: lang })
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-xl space-y-6 text-white">
      <div>
        <h1 className="text-2xl font-bold">{d.settings.title}</h1>
        <p className="text-sm text-gray-400">{d.settings.subtitle}</p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-white/10 bg-[#121629] p-6 space-y-4"
      >
        <div>
          <label className="block text-xs text-gray-400 mb-1.5">
            {d.settings.currency}
          </label>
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
          <span className="text-sm text-gray-300">
            {d.settings.notifications}
          </span>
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
          className="w-full rounded-xl bg-violet-600/80 hover:bg-violet-600 border border-violet-400/20 py-2.5 text-sm font-medium transition"
        >
          {d.settings.saveBtn}
        </button>

        {saved && (
          <p className="text-xs text-emerald-400 text-center">
            {d.settings.savedMsg}
          </p>
        )}
      </form>
    </div>
  );
}

export function LoginPage() {
  const { lang, toggleLanguage, d } = usePageLang();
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
      setError(err.response?.data?.detail || d.auth.invalidCredentials);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title={d.auth.loginTitle}
      subtitle={d.auth.loginSubtitle}
      footer={
        <>
          {d.auth.noAccount}{" "}
          <Link
            to="/register"
            className="text-violet-400 hover:text-violet-300 font-medium hover:underline"
          >
            {d.auth.registerLink}
          </Link>
        </>
      }
    >
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={toggleLanguage}
          className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1 text-xs font-medium text-gray-300 transition"
        >
          {lang === "en" ? "GE ქართული" : "EN English"}
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            {d.auth.email}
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
            {d.auth.password}
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={d.auth.passwordPlaceholder}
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
              {showPassword ? d.auth.hide : d.auth.show}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-violet-600/80 hover:bg-violet-600 disabled:opacity-50 border border-violet-400/20 transition-all py-3 text-sm font-medium text-white/95 shadow-sm mt-2"
        >
          {loading ? d.auth.loggingIn : d.auth.loginBtn}
        </button>
      </form>
    </AuthShell>
  );
}

export function RegisterPage() {
  const { lang, toggleLanguage, d } = usePageLang();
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
      setError(err.response?.data?.detail || d.auth.registerError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title={d.auth.registerTitle}
      subtitle={d.auth.registerSubtitle}
      footer={
        <>
          {d.auth.hasAccount}{" "}
          <Link
            to="/login"
            className="text-violet-400 hover:text-violet-300 font-medium hover:underline"
          >
            {d.auth.loginLink}
          </Link>
        </>
      }
    >
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={toggleLanguage}
          className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 py-1 text-xs font-medium text-gray-300 transition"
        >
          {lang === "en" ? "GE ქართული" : "EN English"}
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            {d.auth.fullName}
          </label>
          <input
            type="text"
            placeholder={d.auth.fullNamePlaceholder}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="w-full rounded-xl bg-[#0b0d17] border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            {d.auth.email}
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
            {d.auth.password}
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={d.auth.passwordPlaceholder}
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
              {showPassword ? d.auth.hide : d.auth.show}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-violet-600/80 hover:bg-violet-600 disabled:opacity-50 border border-violet-400/20 transition-all py-3 text-sm font-medium text-white/95 shadow-sm mt-2"
        >
          {loading ? d.auth.registering : d.auth.registerBtn}
        </button>
      </form>
    </AuthShell>
  );
}

export function AnalyticsPage() {
  const { d } = usePageLang();
  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-2">{d.analytics.title}</h1>
      <p className="text-gray-400">{d.analytics.subtitle}</p>
    </div>
  );
}

export function ModulePage({ title, titleEn, titleKa, descEn, descKa }) {
  const { lang, d } = usePageLang();
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121629] p-6 text-white">
      <h1 className="text-2xl font-bold mb-2">
        {lang === "en"
          ? titleEn || title || d.module.defaultTitle
          : titleKa || title || d.module.defaultTitle}
      </h1>
      <p className="text-sm text-gray-400">
        {lang === "en"
          ? descEn || d.module.defaultDesc
          : descKa || d.module.defaultDesc}
      </p>
    </div>
  );
}

export function NotFoundPage() {
  const { d } = usePageLang();
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 text-white">
      <h1 className="text-5xl font-bold text-violet-400 mb-3">404</h1>
      <h2 className="text-xl font-semibold mb-2">{d.notFound.title}</h2>
      <p className="text-sm text-gray-400 mb-6">{d.notFound.desc}</p>
      <Link
        to="/"
        className="rounded-xl bg-violet-600/80 hover:bg-violet-600 border border-violet-400/20 px-5 py-2.5 text-sm font-medium text-white transition"
      >
        {d.notFound.goHome}
      </Link>
    </div>
  );
}

export { BudgetPage as BudgetsPage };

export function ModulePage({ title = "Module" }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-200">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">
        ეს მოდული მალე დაემატება.
      </p>
    </div>
  );
}