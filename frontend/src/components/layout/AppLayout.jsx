import { useState, useMemo } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import { Search, Bell, Menu, LogOut, User, Plus, Globe } from "lucide-react";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContext.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

const searchableRoutes = [
  { label: { en: "Dashboard", ka: "Dashboard" }, path: "/dashboard" },
  { label: { en: "Overview", ka: "მიმოხილვა" }, path: "/dashboard/overview" },
  { label: { en: "Activity", ka: "აქტივობა" }, path: "/dashboard/activity" },
  { label: { en: "Financial Insights", ka: "ფინანსური ანალიზი" }, path: "/dashboard/insights" },
  { label: { en: "Cash Flow", ka: "ფულადი ნაკადები" }, path: "/dashboard/cash-flow" },
  { label: { en: "Net Worth", ka: "წმინდა ქონება" }, path: "/dashboard/net-worth" },
  { label: { en: "All Transactions", ka: "ყველა ტრანზაქცია" }, path: "/transactions" },
  { label: { en: "Income", ka: "შემოსავლები" }, path: "/transactions/income" },
  { label: { en: "Expenses", ka: "ხარჯები" }, path: "/transactions/expenses" },
  { label: { en: "Recurring Transactions", ka: "განმეორებადი ტრანზაქციები" }, path: "/transactions/recurring" },
  { label: { en: "Pending Operations", ka: "დაგეგმილი ოპერაციები" }, path: "/transactions/pending" },
  { label: { en: "Categories", ka: "კატეგორიები" }, path: "/transactions/categories" },
  { label: { en: "Calendar", ka: "კალენდარი" }, path: "/transactions/calendar" },
  { label: { en: "Import", ka: "იმპორტი" }, path: "/transactions/import" },
  { label: { en: "Export", ka: "ექსპორტი" }, path: "/transactions/export" },
  { label: { en: "Budgets", ka: "ბიუჯეტები" }, path: "/budgets" },
  { label: { en: "Monthly Budget", ka: "თვიური ბიუჯეტი" }, path: "/budgets/monthly" },
  { label: { en: "Yearly Budget", ka: "წლიური ბიუჯეტი" }, path: "/budgets/yearly" },
  { label: { en: "Category Budgets", ka: "კატეგორიული ბიუჯეტები" }, path: "/budgets/categories" },
  { label: { en: "Budget Planner", ka: "ბიუჯეტის დაგეგმვა" }, path: "/budgets/planner" },
  { label: { en: "Budget History", ka: "ბიუჯეტის ისტორია" }, path: "/budgets/history" },
  { label: { en: "Goals", ka: "მიზნები" }, path: "/goals" },
  { label: { en: "Create Goal", ka: "ახალი მიზანი" }, path: "/goals/create" },
  { label: { en: "Goals Progress", ka: "მიზნების პროგრესი" }, path: "/goals/progress" },
  { label: { en: "Analytics", ka: "ანალიტიკა" }, path: "/analytics" },
  { label: { en: "Spending Analysis", ka: "ხარჯების ანალიზი" }, path: "/analytics/spending" },
  { label: { en: "Income Analysis", ka: "შემოსავლების ანალიზი" }, path: "/analytics/income" },
  { label: { en: "Trends", ka: "ტენდენციები" }, path: "/analytics/trends" },
  { label: { en: "Category Statistics", ka: "კატეგორიების სტატისტიკა" }, path: "/analytics/categories" },
  { label: { en: "Reports", ka: "ანგარიშები" }, path: "/reports" },
  { label: { en: "Monthly Reports", ka: "თვიური ანგარიშები" }, path: "/reports/monthly" },
  { label: { en: "Yearly Reports", ka: "წლიური ანგარიშები" }, path: "/reports/yearly" },
  { label: { en: "Custom Reports", ka: "პერსონალური ანგარიშები" }, path: "/reports/custom" },
  { label: { en: "Profile", ka: "პროფილი" }, path: "/profile" },
  { label: { en: "Edit Profile", ka: "პროფილის რედაქტირება" }, path: "/profile/edit" },
  { label: { en: "Settings", ka: "პარამეტრები" }, path: "/settings" },
  { label: { en: "Security", ka: "უსაფრთხოება" }, path: "/settings/security" },
  { label: { en: "Notification Settings", ka: "შეტყობინებების პარამეტრები" }, path: "/settings/notifications" },
  { label: { en: "Currency", ka: "ვალუტა" }, path: "/settings/currency" },
  { label: { en: "Notifications", ka: "შეტყობინებები" }, path: "/notifications" },
  { label: { en: "Help", ka: "დახმარება" }, path: "/help" },
  { label: { en: "FAQ", ka: "FAQ" }, path: "/help/faq" },
  { label: { en: "Support", ka: "მხარდაჭერა" }, path: "/support" },
  { label: { en: "Activity Log", ka: "აქტივობის ისტორია" }, path: "/activity-log" },
];

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, logout } = useAuth();
  const { lang, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return searchableRoutes.filter(
      (r) =>
        r.label.en.toLowerCase().includes(q) ||
        r.label.ka.toLowerCase().includes(q) ||
        r.path.toLowerCase().includes(q)
    );
  }, [query]);

  const handleLogout = () => {
    if (logout) logout();
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-navy-950 text-txt-primary flex">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <header className="sticky top-0 z-30 h-16 bg-navy-900/90 backdrop-blur-md border-b border-line px-4 lg:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md relative">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-navy-800 border border-line text-txt-secondary hover:text-txt-primary"
            >
              <Menu size={18} />
            </button>

            <div className="relative w-full">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-txt-secondary"
              />
              <input
                type="text"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === "en" ? "Search pages..." : "გვერდის ძებნა..."}
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-navy-950 border border-line text-sm text-txt-primary placeholder:text-txt-secondary focus:outline-none focus:border-accent"
              />
              {searchOpen && results.length > 0 && (
                <div className="absolute top-11 left-0 right-0 bg-navy-800 border border-line rounded-xl shadow-2xl overflow-hidden z-50 max-h-64 overflow-y-auto">
                  {results.map((item) => (
                    <button
                      key={item.path}
                      onMouseDown={() => {
                        navigate(item.path);
                        setQuery("");
                        setSearchOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-txt-primary hover:bg-navy-700 transition flex items-center justify-between"
                    >
                      <span>{lang === "en" ? item.label.en : item.label.ka}</span>
                      <span className="text-xs text-txt-secondary">
                        {item.path}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleLanguage}
              title={lang === "en" ? "Switch to Georgian" : "ინგლისურზე გადართვა"}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-navy-800 border border-line text-txt-primary hover:bg-navy-700 text-xs font-semibold transition"
            >
              <Globe size={14} className="text-accent" />
              <span>{lang === "en" ? "KA" : "EN"}</span>
            </button>

            <Link
              to="/transactions"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent hover:bg-accent-hover text-txt-primary text-xs font-medium transition"
            >
              <Plus size={14} />
              <span>{lang === "en" ? "Add" : "დამატება"}</span>
            </Link>

            <Link
              to="/notifications"
              className="p-2 rounded-lg bg-navy-800 border border-line text-txt-secondary hover:text-txt-primary transition relative"
            >
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
            </Link>

            <Link
              to="/profile"
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-800 border border-line text-sm hover:bg-navy-700 transition"
            >
              <User size={16} className="text-accent" />
              <span className="text-txt-primary max-w-[140px] truncate">
                {user?.email || (lang === "en" ? "User" : "მომხმარებელი")}
              </span>
            </Link>

            <button
              onClick={handleLogout}
              title={lang === "en" ? "Log out" : "გასვლა"}
              className="p-2 rounded-lg bg-navy-800 border border-line text-rose-400 hover:bg-rose-500/15 transition"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          <div className="text-xs text-txt-secondary mb-4">
            <span className="opacity-70">ExpenseTracker</span>
            <span className="mx-2">/</span>
            <span className="text-accent">
              {location.pathname.replace("/", "") || "dashboard"}
            </span>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}