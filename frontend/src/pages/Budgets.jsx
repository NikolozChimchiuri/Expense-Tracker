import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    category: "საკვები",
    limit_amount: "",
    period: "monthly",
  });

  const categories = [
    "საკვები",
    "ტრანსპორტი",
    "კომუნალური",
    "გართობა",
    "ჯანმრთელობა",
    "შოპინგი",
    "სხვა",
  ];

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const res = await api.get("/budget");
      setBudgets(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError("ბიუჯეტების ჩატვირთვა ვერ მოხერხდა");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/budget", {
        category: formData.category,
        limit_amount: parseFloat(formData.limit_amount),
        period: formData.period,
      });
      setFormData({
        category: "საკვები",
        limit_amount: "",
        period: "monthly",
      });
      fetchBudgets();
    } catch {
      setError("ბიუჯეტის დამატება ვერ მოხერხდა");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/budget/${id}`);
      setBudgets((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError("ბიუჯეტის წაშლა ვერ მოხერხდა");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">ბიუჯეტი</h2>
        <p className="text-sm text-slate-400 mt-1">
          განსაზღვრეთ ხარჯების ლიმიტები კატეგორიების მიხედვით
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 border border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <select
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="number"
          step="0.01"
          placeholder="ლიმიტის თანხა (₾)"
          required
          value={formData.limit_amount}
          onChange={(e) =>
            setFormData({ ...formData, limit_amount: e.target.value })
          }
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />

        <select
          value={formData.period}
          onChange={(e) => setFormData({ ...formData, period: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        >
          <option value="monthly">თვიური</option>
          <option value="weekly">კვირეული</option>
        </select>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
        >
          დამატება
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-full p-8 text-center text-slate-400 text-sm bg-slate-900 border border-slate-800 rounded-xl">
            იტვირთება...
          </div>
        ) : budgets.length === 0 ? (
          <div className="col-span-full p-8 text-center text-slate-400 text-sm bg-slate-900 border border-slate-800 rounded-xl">
            ბიუჯეტები ჯერ არ არის დამატებული
          </div>
        ) : (
          budgets.map((item) => {
            const limit = Number(item.limit_amount || item.amount || 0);
            const spent = Number(item.spent || 0);
            const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
            const isOver = spent > limit;

            return (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-semibold">{item.category}</h3>
                    <span className="text-xs text-slate-400">
                      {item.period === "weekly" ? "კვირეული" : "თვიური"}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-xs text-rose-400 hover:text-rose-300 transition"
                  >
                    წაშლა
                  </button>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">
                    დახარჯული: <strong className="text-white">{spent.toFixed(2)} ₾</strong>
                  </span>
                  <span className="text-slate-400">
                    ლიმიტი: <strong className="text-white">{limit.toFixed(2)} ₾</strong>
                  </span>
                </div>

                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      isOver ? "bg-rose-500" : "bg-indigo-500"
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}