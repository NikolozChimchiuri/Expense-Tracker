import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "საკვები",
    date: new Date().toISOString().split("T")[0],
  });

  const categories = [
    "საკვები",
    "ტრანსპორტი",
    "კომუნალური",
    "გართობა",
    "ჯანმრთელობა",
    "შოპინგი",
    "ხელფასი",
    "სხვა",
  ];

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await api.get("/transactions");
      setTransactions(res.data);
    } catch {
      setError("ტრანზაქციების ჩატვირთვა ვერ მოხერხდა");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/transactions", {
        ...formData,
        amount: parseFloat(formData.amount),
      });
      setFormData({
        title: "",
        amount: "",
        type: "expense",
        category: "საკვები",
        date: new Date().toISOString().split("T")[0],
      });
      fetchTransactions();
    } catch {
      setError("ტრანზაქციის დამატება ვერ მოხერხდა");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError("ტრანზაქციის წაშლა ვერ მოხერხდა");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">ტრანზაქციები</h2>
        <p className="text-sm text-slate-400 mt-1">
          მართეთ თქვენი შემოსავლები და ხარჯები
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 border border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-6 gap-4"
      >
        <input
          type="text"
          placeholder="დასახელება"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="md:col-span-2 px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />
        <input
          type="number"
          step="0.01"
          placeholder="თანხა"
          required
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        >
          <option value="expense">ხარჯი</option>
          <option value="income">შემოსავალი</option>
        </select>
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
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
        >
          დამატება
        </button>
      </form>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-400 text-sm">
            იტვირთება...
          </div>
        ) : transactions.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-sm">
            ტრანზაქციები ჯერ არ არის დამატებული
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase text-slate-400">
                  <th className="py-3 px-4">დასახელება</th>
                  <th className="py-3 px-4">კატეგორია</th>
                  <th className="py-3 px-4">თარიღი</th>
                  <th className="py-3 px-4">თანხა</th>
                  <th className="py-3 px-4 text-right">მოქმედება</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {transactions.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/30 transition">
                    <td className="py-3 px-4 text-white font-medium">
                      {item.title}
                    </td>
                    <td className="py-3 px-4 text-slate-300">
                      {item.category}
                    </td>
                    <td className="py-3 px-4 text-slate-400">{item.date}</td>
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
                        className="text-xs text-rose-400 hover:text-rose-300 transition"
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
      </div>
    </div>
  );
}