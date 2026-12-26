import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import AppLayout from "./components/layout/AppLayout";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import {
  DashboardPage,
  TransactionsPage,
  BudgetsPage,
  GoalsPage,
  AnalyticsPage,
  SettingsPage,
  ModulePage,
  NotFoundPage,
} from "./pages/AllPages.jsx";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 text-txt-secondary flex items-center justify-center">
        იტვირთება...
      </div>
    );
  }
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/forgot-password"
            element={<ModulePage title="პაროლის აღდგენა" description="აღადგინეთ წვდომა ანგარიშზე" />}
          />
          <Route
            path="/reset-password"
            element={<ModulePage title="პაროლის შეცვლა" description="დააყენეთ ახალი პაროლი" />}
          />

          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/dashboard/overview" element={<AnalyticsPage title="ფინანსური მიმოხილვა" />} />
            <Route path="/dashboard/activity" element={<ModulePage title="ბოლო აქტივობები" description="ანგარიშის ბოლო მოქმედებები" />} />
            <Route path="/dashboard/insights" element={<AnalyticsPage title="ფინანსური ანალიზი" />} />
            <Route path="/dashboard/cash-flow" element={<AnalyticsPage title="ფულადი ნაკადები" />} />
            <Route path="/dashboard/net-worth" element={<ModulePage title="წმინდა ქონება" description="აქტივები და ვალდებულებები" />} />

            <Route path="/transactions" element={<TransactionsPage title="ყველა ტრანზაქცია" />} />
            <Route path="/transactions/income" element={<TransactionsPage filterType="income" title="შემოსავლები" />} />
            <Route path="/transactions/expenses" element={<TransactionsPage filterType="expense" title="ხარჯები" />} />
            <Route path="/transactions/recurring" element={<ModulePage title="განმეორებადი ტრანზაქციები" description="ავტომატური ყოველთვიური ოპერაციები" />} />
            <Route path="/transactions/pending" element={<ModulePage title="დაგეგმილი ოპერაციები" description="მოლოდინის რეჟიმში მყოფი ტრანზაქციები" />} />
            <Route path="/transactions/categories" element={<ModulePage title="კატეგორიების მართვა" description="შემოსავლისა და ხარჯის კატეგორიები" />} />
            <Route path="/transactions/calendar" element={<ModulePage title="ფინანსური კალენდარი" description="ტრანზაქციები თარიღების მიხედვით" />} />
            <Route path="/transactions/import" element={<ModulePage title="მონაცემების იმპორტი" description="CSV ფაილების ატვირთვა" />} />
            <Route path="/transactions/export" element={<ModulePage title="მონაცემების ექსპორტი" description="CSV / PDF ექსპორტი" />} />

            <Route path="/budgets" element={<BudgetsPage title="ბიუჯეტები" />} />
            <Route path="/budgets/monthly" element={<BudgetsPage title="თვიური ბიუჯეტი" />} />
            <Route path="/budgets/yearly" element={<BudgetsPage title="წლიური ბიუჯეტი" />} />
            <Route path="/budgets/categories" element={<BudgetsPage title="კატეგორიული ბიუჯეტები" />} />
            <Route path="/budgets/planner" element={<BudgetsPage title="ბიუჯეტის დაგეგმვა" />} />
            <Route path="/budgets/history" element={<BudgetsPage title="ბიუჯეტის ისტორია" />} />

            <Route path="/goals" element={<GoalsPage title="ფინანსური მიზნები" />} />
            <Route path="/goals/create" element={<GoalsPage title="ახალი მიზნის შექმნა" />} />
            <Route path="/goals/progress" element={<GoalsPage title="მიზნების პროგრესი" />} />

            <Route path="/analytics" element={<AnalyticsPage title="ანალიტიკა" />} />
            <Route path="/analytics/spending" element={<AnalyticsPage title="ხარჯების ანალიზი" />} />
            <Route path="/analytics/income" element={<AnalyticsPage title="შემოსავლების ანალიზი" />} />
            <Route path="/analytics/trends" element={<AnalyticsPage title="ფინანსური ტენდენციები" />} />
            <Route path="/analytics/categories" element={<AnalyticsPage title="კატეგორიების სტატისტიკა" />} />

            <Route path="/reports" element={<AnalyticsPage title="ანგარიშები" />} />
            <Route path="/reports/monthly" element={<AnalyticsPage title="თვიური ანგარიშები" />} />
            <Route path="/reports/yearly" element={<AnalyticsPage title="წლიური ანგარიშები" />} />
            <Route path="/reports/custom" element={<AnalyticsPage title="პერსონალური ანგარიშები" />} />

            <Route path="/profile" element={<SettingsPage title="მომხმარებლის პროფილი" />} />
            <Route path="/profile/edit" element={<SettingsPage title="პროფილის რედაქტირება" />} />
            <Route path="/settings" element={<SettingsPage title="პარამეტრები" />} />
            <Route path="/settings/security" element={<SettingsPage title="უსაფრთხოება" />} />
            <Route path="/settings/notifications" element={<SettingsPage title="შეტყობინებების პარამეტრები" />} />
            <Route path="/settings/preferences" element={<SettingsPage title="პერსონალური პარამეტრები" />} />
            <Route path="/settings/currency" element={<SettingsPage title="ვალუტის პარამეტრები" />} />
            <Route path="/settings/appearance" element={<SettingsPage title="დიზაინის პარამეტრები" />} />

            <Route path="/notifications" element={<ModulePage title="შეტყობინებები" description="ბიუჯეტისა და სისტემის შეტყობინებები" />} />
            <Route path="/help" element={<ModulePage title="დახმარების ცენტრი" description="გამოყენების ინსტრუქცია" />} />
            <Route path="/help/faq" element={<ModulePage title="ხშირად დასმული კითხვები" description="პასუხები პოპულარულ კითხვებზე" />} />
            <Route path="/support" element={<ModulePage title="მხარდაჭერა" description="დაუკავშირდით გუნდს" />} />
            <Route path="/activity-log" element={<ModulePage title="აქტივობის ისტორია" description="უსაფრთხოებისა და ქმედებების ლოგი" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}