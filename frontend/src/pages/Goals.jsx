import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    target_amount: "",
    current_amount: "",
    deadline: "",
  });

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const res = await api.get("/goals");
      setGoals(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError("მიზნების ჩატვირთვა ვერ მოხერხდა");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/goals", {
        title: formData.title,
        target_amount: parseFloat(formData.target_amount),
        current_amount: formData.current_amount
          ? parseFloat(formData.current_amount)
          : 0,
        deadline: formData.deadline || null,
      });
      setFormData({
        title: "",
        target_amount: "",
        current_amount: "",
        deadline: "",
      });
      fetchGoals();
    } catch {
      setError("მიზნის დამატება ვერ მოხერხდა");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/goals/${id}`);
      setGoals((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError("მიზნის წაშლა ვერ მოხერხდა");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">მიზნები</h2>
        <p className="text-sm text-slate-400 mt-1">
          დაგეგმეთ და აკონტროლეთ თქვენი ფინანსური დანაზოგები
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 border border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <input
          type="text"
          placeholder="მიზნის დასახელება"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />

        <input
          type="number"
          step="0.01"
          placeholder="სამიზნე თანხა (₾)"
          required
          value={formData.target_amount}
          onChange={(e) =>
            setFormData({ ...formData, target_amount: e.target.value })
          }
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />

        <input
          type="number"
          step="0.01"
          placeholder="არსებული თანხა (₾)"
          value={formData.current_amount}
          onChange={(e) =>
            setFormData({ ...formData, current_amount: e.target.value })
          }
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />

        <input
          type="date"
          value={formData.deadline}
          onChange={(e) =>
            setFormData({ ...formData, deadline: e.target.value })
          }
          className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500"
        />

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
        ) : goals.length === 0 ? (
          <div className="col-span-full p-8 text-center text-slate-400 text-sm bg-slate-900 border border-slate-800 rounded-xl">
            მიზნები ჯერ არ არის დამატებული
          </div>
        ) : (
          goals.map((item) => {
            const target = Number(item.target_amount || 0);
            const current = Number(item.current_amount || 0);
            const percent =
              target > 0 ? Math.min((current / target) * 100, 100) : 0;

            return (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-semibold">{item.title}</h3>
                    {item.deadline && (
                      <span className="text-xs text-slate-400">
                        ვადა: {item.deadline}
                      </span>
                    )}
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
                    შეგროვებული:{" "}
                    <strong className="text-white">
                      {current.toFixed(2)} ₾
                    </strong>
                  </span>
                  <span className="text-slate-400">
                    მიზანი:{" "}
                    <strong className="text-white">
                      {target.toFixed(2)} ₾
                    </strong>
                  </span>
                </div>

                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <div className="text-right text-xs text-emerald-400 font-medium">
                  {percent.toFixed(1)}%
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}