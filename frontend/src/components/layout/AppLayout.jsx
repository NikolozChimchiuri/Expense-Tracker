import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  ArrowLeftRight,
  Wallet,
  Target,
  BarChart3,
  FileText,
  Bell,
  Settings,
  HelpCircle,
  Search,
  Globe,
  Plus,
  LogOut,
  User,
  Menu,
  X,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const NAV_TEXT = {
  en: {
    dashboard: "Dashboard",
    transactions: "Transactions",
    budgets: "Budgets",
    goals: "Goals",
    analytics: "Analytics",
    reports: "Reports",
    notifications: "Notifications",
    settings: "Settings",
    help: "Help",
    search: "Search pages...",
    add: "Add",
  },
  ka: {
    dashboard: "მთავარი",
    transactions: "ტრანზაქციები",
    budgets: "ბიუჯეტები",
    goals: "მიზნები",
    analytics: "ანალიტიკა",
    reports: "ანგარიშები",
    notifications: "შეტყობინებები",
    settings: "პარამეტრები",
    help: "დახმარება",
    search: "გვერდების ძებნა...",
    add: "დამატება",
  },
};

export default function AppLayout() {
  const ctx = useLanguage() || {};
  const rawLang = ctx.lang || ctx.language || "en";
  const lang = String(rawLang).toLowerCase() === "ka" ? "ka" : "en";
  const toggleLanguage = ctx.toggleLanguage || (() => {});
  const nav = NAV_TEXT[lang];

  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const storedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  const userEmail = storedUser?.email || "user@example.com";

  const navItems = [
    { to: "/dashboard", label: nav.dashboard, icon: LayoutGrid },
    { to: "/transactions", label: nav.transactions, icon: ArrowLeftRight },
    { to: "/budgets", label: nav.budgets, icon: Wallet },
    { to: "/goals", label: nav.goals, icon: Target },
    { to: "/analytics", label: nav.analytics, icon: BarChart3 },
    { to: "/reports", label: nav.reports, icon: FileText },
    { to: "/notifications", label: nav.notifications, icon: Bell },
    { to: "/settings", label: nav.settings, icon: Settings },
    { to: "/help", label: nav.help, icon: HelpCircle },
  ];

  const filteredItems = searchQuery.trim()
    ? navItems.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : navItems;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const currentSlug = location.pathname.replace("/", "") || "dashboard";

  return (
    <div className="min-h-screen bg-[#090b14] text-white flex overflow-x-hidden">
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 bg-[#0d101d] border-r border-white/10 flex flex-col transition-transform duration-200 md:static md:w-60 md:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 px-4 md:px-5 flex items-center justify-between gap-2 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/logo.png"
              alt="SpendPulse Logo"
              className="h-9 w-auto rounded-lg object-contain shrink-0"
            />
            <span className="text-lg font-bold tracking-tight truncate">
              Spend<span className="text-violet-400">Pulse</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden h-8 w-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 shrink-0"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                      : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 px-3 sm:px-6 bg-[#0d101d]/90 backdrop-blur border-b border-white/10 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 min-w-0 flex-1 max-w-sm">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-200 shrink-0"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            <div className="relative flex-1 min-w-0">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={nav.search}
                className="w-full min-w-0 rounded-xl bg-[#090b14] border border-white/10 pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-2.5 sm:px-3 py-2 text-xs font-semibold text-white transition"
            >
              <Globe size={15} className="text-violet-400" />
              <span>{lang === "en" ? "KA" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/transactions")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600/80 hover:bg-violet-600 border border-violet-400/20 px-2.5 sm:px-3.5 py-2 text-xs font-medium text-white transition"
            >
              <Plus size={15} />
              <span className="hidden sm:inline">{nav.add}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/notifications")}
              className="hidden sm:flex h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 items-center justify-center text-gray-300 transition"
            >
              <Bell size={16} />
            </button>

            <div className="hidden lg:flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">
              <User size={14} className="text-gray-400" />
              <span className="truncate max-w-[160px]">{userEmail}</span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="h-9 w-9 rounded-xl border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 flex items-center justify-center text-rose-400 transition"
            >
              <LogOut size={16} />
            </button>
          </div>
        </header>

        <main className="flex-1 min-w-0 p-4 sm:p-6 overflow-y-auto overflow-x-hidden">
          <div className="text-xs text-gray-500 mb-4 truncate">
            SpendPulse / <span className="text-violet-400">{currentSlug}</span>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}