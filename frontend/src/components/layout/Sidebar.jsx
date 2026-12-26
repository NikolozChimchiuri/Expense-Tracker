import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Target,
  BarChart3,
  FileText,
  Settings,
  Bell,
  HelpCircle,
  X,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "მთავარი", icon: LayoutDashboard },
  { to: "/transactions", label: "ტრანზაქციები", icon: ArrowLeftRight },
  { to: "/budgets", label: "ბიუჯეტები", icon: Wallet },
  { to: "/goals", label: "მიზნები", icon: Target },
  { to: "/analytics", label: "ანალიტიკა", icon: BarChart3 },
  { to: "/reports", label: "ანგარიშები", icon: FileText },
  { to: "/notifications", label: "შეტყობინებები", icon: Bell },
  { to: "/settings", label: "პარამეტრები", icon: Settings },
  { to: "/help", label: "დახმარება", icon: HelpCircle },
];

export default function Sidebar({ isOpen = true, onClose }) {
  const location = useLocation();

  return (
    <aside
      className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-navy-900 border-r border-line flex flex-col transition-transform duration-200 ${
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
    >
      <div className="h-16 px-5 border-b border-line flex items-center justify-between">
        <Link to="/dashboard" className="text-lg font-bold text-txt-primary">
          Expense<span className="text-accent">Tracker</span>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden text-txt-secondary hover:text-txt-primary"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            location.pathname === item.to ||
            location.pathname.startsWith(`${item.to}/`);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                active
                  ? "bg-accent/15 text-accent border border-accent/20"
                  : "text-txt-secondary hover:text-txt-primary hover:bg-navy-700/60"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}