import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "რეგისტრაცია ვერ მოხერხდა");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8"
      >
        <h1 className="text-xl font-semibold text-slate-800 dark:text-white mb-1">
          ანგარიშის შექმნა
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          დაიწყეთ თქვენი ხარჯების თვალყურის დევნება
        </p>

        {error && (
          <div className="mb-4 text-sm rounded-lg bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 px-3 py-2">
            {error}
          </div>
        )}

        <label className="block text-sm text-slate-600 dark:text-slate-300 mb-1">ელფოსტა</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
          placeholder="you@example.com"
        />

        <label className="block text-sm text-slate-600 dark:text-slate-300 mb-1">პაროლი</label>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
          placeholder="მინიმუმ 6 სიმბოლო"
        />
        <p className="text-xs text-slate-400 mb-5">მინიმუმ 6 სიმბოლო</p>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 transition disabled:opacity-50"
        >
          {loading ? "იტვირთება..." : "რეგისტრაცია"}
        </button>

        <p className="mt-4 text-sm text-center text-slate-500 dark:text-slate-400">
          უკვე გაქვთ ანგარიში?{" "}
          <Link to="/login" className="text-brand-600 dark:text-brand-400 font-medium">
            შედით სისტემაში
          </Link>
        </p>
      </form>
    </div>
  );
}
