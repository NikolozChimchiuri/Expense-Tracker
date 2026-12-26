import { createContext, useContext, useState } from "react";

const translations = {
  en: {
    nav: {
      dashboard: "Dashboard",
      transactions: "Transactions",
      budget: "Budgets",
      budgets: "Budgets",
      goals: "Goals",
      recurring: "Recurring",
      analytics: "Analytics",
      reports: "Reports",
      notifications: "Notifications",
      settings: "Settings",
      help: "Help",
      logout: "Log out",
      search: "Search pages...",
      add: "Add",
    },
    categories: {
      food: "Food",
      transport: "Transport",
      utilities: "Utilities",
      entertainment: "Entertainment",
      health: "Health",
      shopping: "Shopping",
      salary: "Salary",
      bonus: "Bonus",
      other: "Other",
    },
    authShell: {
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
    auth: {
      loginTitle: "Welcome back",
      loginSubtitle: "Sign in to your account to continue",
      registerTitle: "Create an account",
      registerSubtitle: "Start controlling your finances in just 1 minute",
      fullName: "Full name",
      fullNamePlaceholder: "Enter your full name",
      email: "Email",
      password: "Password",
      passwordPlaceholder: "Minimum 6 characters",
      show: "Show",
      hide: "Hide",
      loginBtn: "Sign in",
      loggingIn: "Signing in...",
      registerBtn: "Sign up",
      registering: "Creating account...",
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?",
      registerLink: "Sign up",
      loginLink: "Sign in",
      invalidCredentials: "Invalid email or password.",
      registerError: "Registration failed. Please try again.",
    },
    dashboard: {
      title: "Dashboard",
      subtitle: "Your financial overview in real time",
      newTransaction: "+ New Transaction",
      totalBalance: "Total Balance",
      income: "Income",
      expense: "Expense",
      recentTransactions: "Recent Transactions",
      viewAll: "View all",
      noTransactions: "No transactions added yet.",
      budgets: "Budgets",
      manage: "Manage",
      noBudgets: "No limits added yet.",
      goals: "Goals",
      noGoals: "No goals added yet.",
    },
    transactions: {
      title: "Transactions",
      subtitle: "Add, filter, and manage your income and expenses",
      loadError: "Failed to load transactions.",
      addError: "Failed to add transaction.",
      deleteError: "Failed to delete transaction.",
      namePlaceholder: "Title",
      amountPlaceholder: "Amount",
      expense: "Expense",
      income: "Income",
      addBtn: "+ Add Transaction",
      adding: "Adding...",
      history: "History",
      searchPlaceholder: "Search by title or category...",
      colTitle: "Title",
      colCategory: "Category",
      colDate: "Date",
      colAmount: "Amount",
      colAction: "Action",
      delete: "Delete",
      empty: "No records found.",
    },
    budget: {
      title: "Budgets",
      subtitle: "Set monthly limits by category",
      limitPlaceholder: "Limit amount",
      addBtn: "Add Limit",
      saving: "Saving...",
      spent: "Spent",
      used: "used",
    },
    goals: {
      title: "Savings Goals",
      subtitle: "Save money for your future plans",
      namePlaceholder: "Goal name",
      targetPlaceholder: "Target amount",
      addBtn: "+ Add Goal",
      creating: "Creating...",
    },
    settings: {
      title: "Settings",
      subtitle: "Manage your account and interface preferences",
      currency: "Currency",
      notifications: "Notifications",
      saveBtn: "Save",
      savedMsg: "Settings saved successfully!",
    },
    analytics: {
      title: "Analytics",
      subtitle: "Your financial analytics and spending trends will appear here.",
    },
    module: {
      defaultTitle: "Module",
      defaultDesc: "This module is ready.",
    },
    notFound: {
      title: "Page Not Found",
      desc: "The page you are looking for does not exist.",
      goHome: "Go Home",
    },
  },
  ka: {
    nav: {
      dashboard: "მთავარი",
      transactions: "ტრანზაქციები",
      budget: "ბიუჯეტები",
      budgets: "ბიუჯეტები",
      goals: "მიზნები",
      recurring: "განმეორებადი",
      analytics: "ანალიტიკა",
      reports: "ანგარიშები",
      notifications: "შეტყობინებები",
      settings: "პარამეტრები",
      help: "დახმარება",
      logout: "გასვლა",
      search: "გვერდების ძებნა...",
      add: "დამატება",
    },
    categories: {
      food: "საკვები",
      transport: "ტრანსპორტი",
      utilities: "კომუნალური",
      entertainment: "გართობა",
      health: "ჯანმრთელობა",
      shopping: "შოპინგი",
      salary: "ხელფასი",
      bonus: "ბონუსი",
      other: "სხვა",
    },
    authShell: {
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
    auth: {
      loginTitle: "მოგესალმებით",
      loginSubtitle: "შედით თქვენს ანგარიშში გასაგრძელებლად",
      registerTitle: "შექმენი ანგარიში",
      registerSubtitle: "დაიწყე შენი ფინანსების კონტროლი სულ რაღაც 1 წუთში",
      fullName: "სახელი და გვარი",
      fullNamePlaceholder: "შეიყვანეთ სახელი და გვარი",
      email: "ელ-ფოსტა",
      password: "პაროლი",
      passwordPlaceholder: "მინიმუმ 6 სიმბოლო",
      show: "ჩვენება",
      hide: "დამალვა",
      loginBtn: "შესვლა",
      loggingIn: "შესვლა...",
      registerBtn: "რეგისტრაცია",
      registering: "იქმნება ანგარიში...",
      noAccount: "არ გაქვთ ანგარიში?",
      hasAccount: "უკვე გაქვთ ანგარიში?",
      registerLink: "რეგისტრაცია",
      loginLink: "შესვლა",
      invalidCredentials: "ელ-ფოსტა ან პაროლი არასწორია.",
      registerError: "რეგისტრაცია ვერ მოხერხდა. სცადეთ თავიდან.",
    },
    dashboard: {
      title: "მთავარი პანელი",
      subtitle: "თქვენი ფინანსური სურათი რეალურ დროში",
      newTransaction: "+ ახალი ტრანზაქცია",
      totalBalance: "საერთო ბალანსი",
      income: "შემოსავალი",
      expense: "ხარჯი",
      recentTransactions: "ბოლო ტრანზაქციები",
      viewAll: "ყველას ნახვა",
      noTransactions: "ტრანზაქციები ჯერ არ არის დამატებული.",
      budgets: "ბიუჯეტები",
      manage: "მართვა",
      noBudgets: "ლიმიტები არ არის დამატებული.",
      goals: "მიზნები",
      noGoals: "მიზნები ჯერ არ გაქვთ.",
    },
    transactions: {
      title: "ტრანზაქციები",
      subtitle: "დაამატე, გაფილტრე და მართე შემოსავლები და ხარჯები",
      loadError: "ტრანზაქციების ჩატვირთვა ვერ მოხერხდა.",
      addError: "ტრანზაქცია ვერ დაემატა.",
      deleteError: "წაშლა ვერ მოხერხდა.",
      namePlaceholder: "დასახელება",
      amountPlaceholder: "თანხა",
      expense: "ხარჯი",
      income: "შემოსავალი",
      addBtn: "+ ტრანზაქციის დამატება",
      adding: "ემატება...",
      history: "ისტორია",
      searchPlaceholder: "ძებნა დასახელებით ან კატეგორიით...",
      colTitle: "დასახელება",
      colCategory: "კატეგორია",
      colDate: "თარიღი",
      colAmount: "თანხა",
      colAction: "მოქმედება",
      delete: "წაშლა",
      empty: "ჩანაწერები არ მოიძებნა.",
    },
    budget: {
      title: "ბიუჯეტი",
      subtitle: "განსაზღვრე ყოველთვიური ლიმიტები კატეგორიების მიხედვით",
      limitPlaceholder: "ლიმიტის თანხა",
      addBtn: "ლიმიტის დამატება",
      saving: "ინახება...",
      spent: "დახარჯული",
      used: "გამოყენებული",
    },
    goals: {
      title: "დანაზოგის მიზნები",
      subtitle: "დააგროვე თანხა შენი მომავალი გეგმებისთვის",
      namePlaceholder: "მიზნის სახელი",
      targetPlaceholder: "სამიზნე თანხა",
      addBtn: "+ მიზნის დამატება",
      creating: "იქმნება...",
    },
    settings: {
      title: "პარამეტრები",
      subtitle: "მართე ანგარიშის და ინტერფეისის პარამეტრები",
      currency: "ვალუტა",
      notifications: "შეტყობინებები",
      saveBtn: "შენახვა",
      savedMsg: "პარამეტრები წარმატებით შეინახა!",
    },
    analytics: {
      title: "ანალიტიკა",
      subtitle: "თქვენი ფინანსური ანალიტიკა და ხარჯების ტენდენციები.",
    },
    module: {
      defaultTitle: "მოდული",
      defaultDesc: "ეს მოდული მზადაა.",
    },
    notFound: {
      title: "გვერდი ვერ მოიძებნა",
      desc: "მოთხოვნილი გვერდი არ არსებობს.",
      goHome: "მთავარზე დაბრუნება",
    },
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(
    () => localStorage.getItem("lang") || "en"
  );

  const setLang = (value) => {
    const next = String(value).toLowerCase() === "ka" ? "ka" : "en";
    localStorage.setItem("lang", next);
    setLangState(next);
  };

  const toggleLanguage = () => {
    setLangState((prev) => {
      const next = prev === "en" ? "ka" : "en";
      localStorage.setItem("lang", next);
      return next;
    });
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        language: lang,
        setLang,
        setLanguage: setLang,
        toggleLanguage,
        t: translations[lang] || translations.en,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}