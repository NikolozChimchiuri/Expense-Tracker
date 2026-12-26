import { ShieldCheck, Check } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const SHELL_TEXT = {
  en: {
    badge: "Smart Financial Assistant",
    heroTitle: "Manage your finances calmly and easily",
    heroSubtitle:
      "Track daily expenses, set budget limits, and save for your goals in one place.",
    balanceLabel: "Monthly Balance",
    income: "Income",
    expenses: "Expenses",
    features: [
      "Automatic categories and detailed analytics",
      "Budget control and savings goals",
      "Secure and fast access from any device",
    ],
    securityNote: "Your financial data is fully encrypted",
  },
  ka: {
    badge: "სმარტ ფინანსური ასისტენტი",
    heroTitle: "მართე შენი ფინანსები მშვიდად და მარტივად",
    heroSubtitle:
      "აკონტროლე ყოველდღიური ხარჯები, დააყენე ბიუჯეტის ლიმიტები და დააგროვე თანხა შენი მიზნებისთვის ერთ სივრცეში.",
    balanceLabel: "თვის ბალანსი",
    income: "შემოსავალი",
    expenses: "ხარჯი",
    features: [
      "ავტომატური კატეგორიები და დეტალური ანალიტიკა",
      "ბიუჯეტის კონტროლი და დანაზოგის მიზნები",
      "დაცული და სწრაფი წვდომა ნებისმიერი მოწყობილობიდან",
    ],
    securityNote: "თქვენი ფინანსური მონაცემები სრულად დაშიფრულია",
  },
};

export default function AuthShell({ title, subtitle, footer, children }) {
  const { lang } = useLanguage() || {};
  const shell = SHELL_TEXT[lang] || SHELL_TEXT.en;

  return (
    <div className="min-h-screen bg-[#090b14] text-white grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-[#0e1224] via-[#0b0e1d] to-[#090b14] border-r border-white/10">
        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="h-9 w-9 rounded-xl bg-violet-600/80 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight">
              Expense<span className="text-violet-400">Tracker</span>
            </span>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {shell.badge}
          </span>

          <h1 className="text-4xl font-bold leading-tight mb-4 max-w-md">
            {shell.heroTitle}
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed max-w-md mb-10">
            {shell.heroSubtitle}
          </p>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 max-w-sm mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">
                  {shell.balanceLabel}
                </p>
                <p className="text-2xl font-bold">₾ 4,280.50</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                +14.2%
              </span>
            </div>

            <div className="flex items-end gap-2 h-14 mb-4">
              {[35, 50, 40, 65, 55, 85, 70].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-sm ${
                    i === 5 ? "bg-violet-500/80" : "bg-violet-500/25"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-6 text-xs">
              <span className="flex items-center gap-1.5 text-gray-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {shell.income}: <strong className="text-white">₾ 6,100</strong>
              </span>
              <span className="flex items-center gap-1.5 text-gray-300">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                {shell.expenses}: <strong className="text-white">₾ 1,819</strong>
              </span>
            </div>
          </div>

          <ul className="space-y-2.5 text-sm text-gray-300">
            {shell.features.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2.5">
                <Check size={15} className="text-violet-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500 pt-8">
          <ShieldCheck size={15} className="text-emerald-500/70" />
          <span>{shell.securityNote}</span>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0e111f] p-8 shadow-2xl">
          <h2 className="text-2xl font-bold mb-1.5">{title}</h2>
          <p className="text-sm text-gray-400 mb-6">{subtitle}</p>
          {children}
          {footer && (
            <div className="mt-6 text-center text-sm text-gray-400">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}