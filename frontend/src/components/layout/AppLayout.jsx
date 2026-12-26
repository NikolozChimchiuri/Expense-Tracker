import { useState, useMemo } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import { Search, Bell, Menu, LogOut, User, Plus } from "lucide-react";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContext.jsx";

const searchableRoutes = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "მიმოხილვა", path: "/dashboard/overview" },
  { label: "აქტივობა", path: "/dashboard/activity" },
  { label: "ფინანსური ანალიზი", path: "/dashboard/insights" },
  { label: "ფულადი ნაკადები", path: "/dashboard/cash-flow" },
  { label: "წმინდა ქონება", path: "/dashboard/net-worth" },
  { label: "ყველა ტრანზაქცია", path: "/transactions" },
  { label: "შემოსავლები", path: "/transactions/income" },
  { label: "ხარჯები", path: "/transactions/expenses" },
  { label: "განმეორებადი ტრანზაქციები", path: "/transactions/recurring" },
  { label: "დაგეგმილი ოპერაციები", path: "/transactions/pending" },
  { label: "კატეგორიები", path: "/transactions/categories" },
  { label: "კალენდარი", path: "/transactions/calendar" },
  { label: "იმპორტი", path: "/transactions/import" },
  { label: "ექსპორტი", path: "/transactions/export" },
  { label: "ბიუჯეტები", path: "/budgets" },
  { label: "თვიური ბიუჯეტი", path: "/budgets/monthly" },
  { label: "წლიური ბიუჯეტი", path: "/budgets/yearly" },
  { label: "კატეგორიული ბიუჯეტები", path: "/budgets/categories" },
  { label: "ბიუჯეტის დაგეგმვა", path: "/budgets/planner" },
  { label: "ბიუჯეტის ისტორია", path: "/budgets/history" },
  { label: "მიზნები", path: "/goals" },
  { label: "ახალი მიზანი", path: "/goals/create" },
  { label: "მიზნების პროგრესი", path: "/goals/progress" },
  { label: "ანალიტიკა", path: "/analytics" },
  { label: "ხარჯების ანალიზი", path: "/analytics/spending" },
  { label: "შემოსავლების ანალიზი", path: "/analytics/income" },
  { label: "ტენდენციები", path: "/analytics/trends" },
  { label: "კატეგორიების სტატისტიკა", path: "/analytics/categories" },
  { label: "ანგარიშები", path: "/reports" },
  { label: "თვიური ანგარიშები", path: "/reports/monthly" },
  { label: "წლიური ანგარიშები", path: "/reports/yearly" },
  { label: "პერსონალური ანგარიშები", path: "/reports/custom" },
  { label: "პროფილი", path: "/profile" },
  { label: "პროფილის რედაქტირება", path: "/profile/edit" },
  { label: "პარამეტრები", path: "/settings" },
  { label: "უსაფრთხოება", path: "/settings/security" },
  { label: "შეტყობინებების პარამეტრები", path: "/settings/notifications" },
  { label: "ვალუტა", path: "/settings/currency" },
  { label: "შეტყობინებები", path: "/notifications" },
  { label: "დახმარება", path: "/help" },
  { label: "FAQ", path: "/help/faq" },
  { label: "მხარდაჭერა", path: "/support" },
  { label: "აქტივობის ისტორია", path: "/activity-log" },
];

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchableRoutes.filter((r) =>
      r.label.toLowerCase().includes(query.toLowerCase())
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

      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-200 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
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
                placeholder="გვერდის ძებნა..."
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
                      <span>{item.label}</span>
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
            <Link
              to="/transactions"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent hover:bg-accent-hover text-txt-primary text-xs font-medium transition"
            >
              <Plus size={14} />
              <span>დამატება</span>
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
                {user?.email || "მომხმარებელი"}
              </span>
            </Link>

            <button
              onClick={handleLogout}
              title="გასვლა"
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