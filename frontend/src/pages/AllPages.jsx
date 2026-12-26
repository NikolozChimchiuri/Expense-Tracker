import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Card from "../components/ui/Card";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext.jsx";

function useFinanceData() {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  const reload = async () => {
    setLoading(true);
    try {
      const [tRes, bRes, gRes] = await Promise.allSettled([
        api.get("/transactions"),
        api.get("/budget"),
        api.get("/goals"),
      ]);
      if (tRes.status === "fulfilled" && Array.isArray(tRes.value.data)) {
        setTransactions(tRes.value.data);
      }
      if (bRes.status === "fulfilled" && Array.isArray(bRes.value.data)) {
        setBudgets(bRes.value.data);
      }
      if (gRes.status === "fulfilled" && Array.isArray(gRes.value.data)) {
        setGoals(gRes.value.data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount || 0), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount || 0), 0);

  const balance = totalIncome - totalExpense;
  const savingsRate =
    totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : "0.0";

  return {
    transactions,
    budgets,
    goals,
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    loading,
    reload,
  };
}

function MetricCard({ label, value, color = "text-txt-primary" }) {
  return (
    <Card>
      <p className="text-xs text-txt-secondary">{label}</p>
      <p className={`text-2xl font-bold mt-1.5 ${color}`}>{value}</p>
    </Card>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const {
    transactions,
    budgets,
    goals,
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    loading,
  } = useFinanceData();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`მოგესალმებით, ${user?.email?.split("@")[0] || "მომხმარებელო"}`}
        description={new Date().toLocaleDateString("ka-GE", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
        actions={
          <Link to="/transactions">
            <Button>ახალი ტრანზაქცია</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          label="მთლიანი ბალანსი"
          value={`${balance.toFixed(2)} ₾`}
          color={balance >= 0 ? "text-accent" : "text-rose-400"}
        />
        <MetricCard
          label="შემოსავალი"
          value={`+${totalIncome.toFixed(2)} ₾`}
          color="text-emerald-400"
        />
        <MetricCard
          label="ხარჯი"
          value={`-${totalExpense.toFixed(2)} ₾`}
          color="text-rose-400"
        />
        <MetricCard
          label="დანაზოგის წილი"
          value={`${savingsRate}%`}
          color="text-txt-primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-txt-primary">
              ბოლო ტრანზაქციები
            </h3>
            <Link
              to="/transactions"
              className="text-xs text-accent hover:underline"
            >
              ყველას ნახვა
            </Link>
          </div>
          {loading ? (
            <p className="text-sm text-txt-secondary">იტვირთება...</p>
          ) : transactions.length === 0 ? (
            <p className="text-sm text-txt-secondary">ტრანზაქციები არ არის</p>
          ) : (
            <div className="space-y-2">
              {transactions.slice(0, 6).map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between py-2 border-b border-line/60 last:border-0 text-sm"
                >
                  <div>
                    <p className="text-txt-primary font-medium">{t.title}</p>
                    <p className="text-xs text-txt-secondary">
                      {t.category} • {t.date}
                    </p>
                  </div>
                  <span
                    className={`font-semibold ${
                      t.type === "income" ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {Number(t.amount).toFixed(2)} ₾
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-txt-primary">
              ბიუჯეტები და მიზნები
            </h3>
            <Link to="/budgets" className="text-xs text-accent hover:underline">
              მართვა
            </Link>
          </div>
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-navy-700 border border-line flex justify-between text-sm">
              <span className="text-txt-secondary">აქტიური ბიუჯეტები</span>
              <span className="text-txt-primary font-semibold">
                {budgets.length}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-navy-700 border border-line flex justify-between text-sm">
              <span className="text-txt-secondary">ფინანსური მიზნები</span>
              <span className="text-txt-primary font-semibold">
                {goals.length}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-navy-700 border border-line flex justify-between text-sm">
              <span className="text-txt-secondary">სულ ტრანზაქციები</span>
              <span className="text-txt-primary font-semibold">
                {transactions.length}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function TransactionsPage({
  filterType = "all",
  title = "ტრანზაქციები",
}) {
  const { transactions, loading, reload } = useFinanceData();
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: filterType === "income" ? "income" : "expense",
    category: "საკვები",
    date: new Date().toISOString().split("T")[0],
  });

  const filtered = transactions.filter((t) => {
    const matchType = filterType === "all" || t.type === filterType;
    const matchSearch =
      !search ||
      t.title?.toLowerCase().includes(search.toLowerCase()) ||
      t.category?.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/transactions", {
        ...form,
        amount: parseFloat(form.amount),
      });
      setForm({
        title: "",
        amount: "",
        type: filterType === "income" ? "income" : "expense",
        category: "საკვები",
        date: new Date().toISOString().split("T")[0],
      });
      reload();
    } catch {
      setError("ტრანზაქციის დამატება ვერ მოხერხდა");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      reload();
    } catch {
      setError("ტრანზაქციის წაშლა ვერ მოხერხდა");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description="მართეთ შემოსავლები და ხარჯები რეალურ დროში"
      />

      {error && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
          {error}
        </div>
      )}

      <Card>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-6 gap-3"
        >
          <input
            type="text"
            required
            placeholder="დასახელება"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="md:col-span-2 px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <input
            type="number"
            step="0.01"
            required
            placeholder="თანხა"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          >
            <option value="expense">ხარჯი</option>
            <option value="income">შემოსავალი</option>
          </select>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          >
            <option value="საკვები">საკვები</option>
            <option value="ტრანსპორტი">ტრანსპორტი</option>
            <option value="კომუნალური">კომუნალური</option>
            <option value="გართობა">გართობა</option>
            <option value="ჯანმრთელობა">ჯანმრთელობა</option>
            <option value="შოპინგი">შოპინგი</option>
            <option value="ხელფასი">ხელფასი</option>
            <option value="სხვა">სხვა</option>
          </select>
          <Button type="submit">დამატება</Button>
        </form>
      </Card>

      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b border-line flex justify-between items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ძებნა დასახელებით ან კატეგორიით..."
            className="w-full max-w-sm px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <span className="text-xs text-txt-secondary whitespace-nowrap">
            სულ: {filtered.length}
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-txt-secondary">
            იტვირთება...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-txt-secondary">
            მონაცემები არ მოიძებნა
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase text-txt-secondary">
                  <th className="py-3 px-4">დასახელება</th>
                  <th className="py-3 px-4">კატეგორია</th>
                  <th className="py-3 px-4">თარიღი</th>
                  <th className="py-3 px-4">თანხა</th>
                  <th className="py-3 px-4 text-right">მოქმედება</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-navy-700/40 transition">
                    <td className="py-3 px-4 font-medium text-txt-primary">
                      {item.title}
                    </td>
                    <td className="py-3 px-4 text-txt-secondary">
                      {item.category}
                    </td>
                    <td className="py-3 px-4 text-txt-secondary">
                      {item.date}
                    </td>
                    <td
                      className={`py-3 px-4 font-semibold ${
                        item.type === "income"
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}
                    >
                      {item.type === "income" ? "+" : "-"}
                      {Number(item.amount).toFixed(2)} ₾
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-xs text-rose-400 hover:underline"
                      >
                        წაშლა
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

export function BudgetsPage({ title = "ბიუჯეტები" }) {
  const { budgets, loading, reload } = useFinanceData();
  const [form, setForm] = useState({
    category: "საკვები",
    limit_amount: "",
    period: "monthly",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/budget", {
      category: form.category,
      limit_amount: parseFloat(form.limit_amount),
      period: form.period,
    });
    setForm({ category: "საკვები", limit_amount: "", period: "monthly" });
    reload();
  };

  const handleDelete = async (id) => {
    await api.delete(`/budget/${id}`);
    reload();
  };

  return (
    <div className="space-y-6">
      <PageHeader title={title} description="ხარჯების ლიმიტების დაგეგმვა" />
      <Card>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-4 gap-3"
        >
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          >
            <option value="საკვები">საკვები</option>
            <option value="ტრანსპორტი">ტრანსპორტი</option>
            <option value="კომუნალური">კომუნალური</option>
            <option value="გართობა">გართობა</option>
            <option value="ჯანმრთელობა">ჯანმრთელობა</option>
            <option value="შოპინგი">შოპინგი</option>
            <option value="სხვა">სხვა</option>
          </select>
          <input
            type="number"
            step="0.01"
            required
            placeholder="ლიმიტი (₾)"
            value={form.limit_amount}
            onChange={(e) => setForm({ ...form, limit_amount: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <select
            value={form.period}
            onChange={(e) => setForm({ ...form, period: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          >
            <option value="monthly">თვიური</option>
            <option value="yearly">წლიური</option>
          </select>
          <Button type="submit">დამატება</Button>
        </form>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <Card>იტვირთება...</Card>
        ) : budgets.length === 0 ? (
          <Card>ბიუჯეტები ჯერ არ არის დამატებული</Card>
        ) : (
          budgets.map((b) => {
            const limit = Number(b.limit_amount || b.amount || 0);
            const spent = Number(b.spent || 0);
            const pct = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
            const barColor =
              pct >= 100
                ? "bg-rose-500"
                : pct >= 75
                  ? "bg-amber-500"
                  : "bg-accent";
            return (
              <Card key={b.id} className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-txt-primary">
                    {b.category}
                  </h3>
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="text-xs text-rose-400 hover:underline"
                  >
                    წაშლა
                  </button>
                </div>
                <div className="flex justify-between text-xs text-txt-secondary">
                  <span>{spent.toFixed(2)} ₾</span>
                  <span>{limit.toFixed(2)} ₾</span>
                </div>
                <div className="w-full h-2 bg-navy-950 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

export function GoalsPage({ title = "ფინანსური მიზნები" }) {
  const { goals, loading, reload } = useFinanceData();
  const [form, setForm] = useState({
    title: "",
    target_amount: "",
    current_amount: "",
    deadline: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/goals", {
      title: form.title,
      target_amount: parseFloat(form.target_amount),
      current_amount: form.current_amount ? parseFloat(form.current_amount) : 0,
      deadline: form.deadline || null,
    });
    setForm({ title: "", target_amount: "", current_amount: "", deadline: "" });
    reload();
  };

  const handleDelete = async (id) => {
    await api.delete(`/goals/${id}`);
    reload();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description="დაგეგმეთ და აკონტროლეთ დანაზოგები"
      />
      <Card>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-5 gap-3"
        >
          <input
            type="text"
            required
            placeholder="მიზნის დასახელება"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <input
            type="number"
            step="0.01"
            required
            placeholder="სამიზნე (₾)"
            value={form.target_amount}
            onChange={(e) =>
              setForm({ ...form, target_amount: e.target.value })
            }
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <input
            type="number"
            step="0.01"
            placeholder="არსებული (₾)"
            value={form.current_amount}
            onChange={(e) =>
              setForm({ ...form, current_amount: e.target.value })
            }
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <input
            type="date"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            className="px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
          />
          <Button type="submit">დამატება</Button>
        </form>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <Card>იტვირთება...</Card>
        ) : goals.length === 0 ? (
          <Card>მიზნები ჯერ არ არის დამატებული</Card>
        ) : (
          goals.map((g) => {
            const target = Number(g.target_amount || 0);
            const current = Number(g.current_amount || 0);
            const pct =
              target > 0 ? Math.min((current / target) * 100, 100) : 0;
            return (
              <Card key={g.id} className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-txt-primary">{g.title}</h3>
                  <button
                    onClick={() => handleDelete(g.id)}
                    className="text-xs text-rose-400 hover:underline"
                  >
                    წაშლა
                  </button>
                </div>
                <div className="flex justify-between text-xs text-txt-secondary">
                  <span>{current.toFixed(2)} ₾</span>
                  <span>{target.toFixed(2)} ₾</span>
                </div>
                <div className="w-full h-2 bg-navy-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}

export function AnalyticsPage({ title = "ანალიტიკა" }) {
  const {
    transactions,
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    loading,
  } = useFinanceData();

  const byCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      const cat = t.category || "სხვა";
      acc[cat] = (acc[cat] || 0) + Number(t.amount || 0);
      return acc;
    }, {});

  const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description="ფინანსური სტატისტიკა და განაწილება"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="შემოსავალი"
          value={`${totalIncome.toFixed(2)} ₾`}
          color="text-emerald-400"
        />
        <MetricCard
          label="ხარჯი"
          value={`${totalExpense.toFixed(2)} ₾`}
          color="text-rose-400"
        />
        <MetricCard
          label="ბალანსი"
          value={`${balance.toFixed(2)} ₾`}
          color="text-accent"
        />
        <MetricCard label="დანაზოგი" value={`${savingsRate}%`} />
      </div>
      <Card className="space-y-4">
        <h3 className="font-semibold text-txt-primary">
          ხარჯები კატეგორიების მიხედვით
        </h3>
        {loading ? (
          <p className="text-sm text-txt-secondary">იტვირთება...</p>
        ) : sorted.length === 0 ? (
          <p className="text-sm text-txt-secondary">მონაცემები ჯერ არ არის</p>
        ) : (
          sorted.map(([cat, amt]) => {
            const pct = totalExpense > 0 ? (amt / totalExpense) * 100 : 0;
            return (
              <div key={cat} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-txt-primary">{cat}</span>
                  <span className="text-txt-secondary">
                    {amt.toFixed(2)} ₾ ({pct.toFixed(1)}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-navy-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </Card>
    </div>
  );
}

export function SettingsPage({ title = "პარამეტრები" }) {
  const { user } = useAuth();
  const [currency, setCurrency] = useState(
    localStorage.getItem("preferred_currency") || "GEL",
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("preferred_currency", currency);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader
        title={title}
        description="ანგარიშისა და სისტემის პარამეტრები"
      />
      {saved && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
          პარამეტრები შენახულია
        </div>
      )}
      <Card>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs text-txt-secondary mb-1">
              ელ-ფოსტა
            </label>
            <input
              type="text"
              readOnly
              value={user?.email || ""}
              className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm text-txt-secondary"
            />
          </div>
          <div>
            <label className="block text-xs text-txt-secondary mb-1">
              ვალუტა
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-navy-950 border border-line text-sm"
            >
              <option value="GEL">GEL (₾)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
          <Button type="submit">შენახვა</Button>
        </form>
      </Card>
    </div>
  );
}

export function ModulePage({ title, description }) {
  const { totalIncome, totalExpense, balance, transactions } = useFinanceData();
  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          label="შემოსავალი"
          value={`${totalIncome.toFixed(2)} ₾`}
          color="text-emerald-400"
        />
        <MetricCard
          label="ხარჯი"
          value={`${totalExpense.toFixed(2)} ₾`}
          color="text-rose-400"
        />
        <MetricCard
          label="ბალანსი"
          value={`${balance.toFixed(2)} ₾`}
          color="text-accent"
        />
      </div>
      <Card>
        <p className="text-sm text-txt-secondary">
          დაკავშირებულია ბექენდთან — ჩანაწერების რაოდენობა:{" "}
          <strong className="text-txt-primary">{transactions.length}</strong>
        </p>
      </Card>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
      <h1 className="text-6xl font-bold text-accent">404</h1>
      <p className="text-txt-secondary">გვერდი ვერ მოიძებნა</p>
      <Link to="/dashboard">
        <Button>მთავარზე დაბრუნება</Button>
      </Link>
    </div>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      if (res.data?.access_token) {
        localStorage.setItem("token", res.data.access_token);
        window.location.href = "/dashboard";
      }
    } catch {
      setError("ელ-ფოსტა ან პაროლი არასწორია");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-txt-primary">
            Expense<span className="text-accent">Tracker</span>
          </h1>
          <p className="text-sm text-txt-secondary mt-1">
            შედით თქვენს ანგარიშზე
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            placeholder="ელ-ფოსტა"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-line text-sm text-txt-primary focus:outline-none focus:border-accent"
          />
          <input
            type="password"
            required
            placeholder="პაროლი"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-line text-sm text-txt-primary focus:outline-none focus:border-accent"
          />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "იტვირთება..." : "შესვლა"}
          </Button>
        </form>

        <p className="text-center text-sm text-txt-secondary">
          არ გაქვთ ანგარიში?{" "}
          <Link to="/register" className="text-accent hover:underline">
            რეგისტრაცია
          </Link>
        </p>
      </Card>
    </div>
  );
}

export function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/register", {
        full_name: fullName,
        email,
        password,
      });
      const res = await api.post("/auth/login", { email, password });
      if (res.data?.access_token) {
        localStorage.setItem("token", res.data.access_token);
        if (res.data?.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }
        window.location.href = "/";
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "რეგისტრაცია ვერ მოხერხდა. სცადეთ თავიდან.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-txt-primary">
            Expense<span className="text-accent">Tracker</span>
          </h1>
          <p className="text-sm text-txt-secondary mt-1">
            შექმენით ახალი ანგარიში
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="სახელი და გვარი"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-line text-sm text-txt-primary focus:outline-none focus:border-accent"
          />
          <input
            type="email"
            required
            placeholder="ელ-ფოსტა"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-line text-sm text-txt-primary focus:outline-none focus:border-accent"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="პაროლი (მინ. 6 სიმბოლო)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-navy-950 border border-line text-sm text-txt-primary focus:outline-none focus:border-accent"
          />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "იტვირთება..." : "რეგისტრაცია"}
          </Button>
        </form>

        <p className="text-center text-sm text-txt-secondary">
          უკვე გაქვთ ანგარიში?{" "}
          <Link to="/login" className="text-accent hover:underline">
            შესვლა
          </Link>
        </p>
      </Card>
    </div>
  );
}
