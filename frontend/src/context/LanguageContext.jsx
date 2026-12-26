import { createContext, useContext, useState, useEffect } from "react";

const translations = {
  en: {
    nav: {
      dashboard: "Dashboard",
      transactions: "Transactions",
      budget: "Budget",
      goals: "Savings Goals",
      recurring: "Recurring",
      analytics: "Analytics",
      notifications: "Notifications",
      settings: "Settings",
      logout: "Log out",
    },
    auth: {
      loginTitle: "Welcome back",
      loginSubtitle: "Sign in to your account to manage your finances",
      registerTitle: "Create an account",
      registerSubtitle: "Start controlling your finances in under a minute",
      fullName: "Full name",
      fullNamePlaceholder: "e.g. John Doe",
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
    },
  },
  ka: {
    nav: {
      dashboard: "მთავარი",
      transactions: "ტრანზაქციები",
      budget: "ბიუჯეტი",
      goals: "მიზნები",
      recurring: "განმეორებადი",
      analytics: "ანალიტიკა",
      notifications: "შეტყობინებები",
      settings: "პარამეტრები",
      logout: "გასვლა",
    },
    auth: {
      loginTitle: "მოგესალმები",
      loginSubtitle: "შედი შენს ანგარიშზე ფინანსების სამართავად",
      registerTitle: "შექმენი ანგარიში",
      registerSubtitle: "დაიწყე შენი ფინანსების კონტროლი სულ რაღაც 1 წუთში",
      fullName: "სახელი და გვარი",
      fullNamePlaceholder: "მაგ. გიორგი ბერიძე",
      email: "ელ-ფოსტა",
      password: "პაროლი",
      passwordPlaceholder: "მინიმუმ 6 სიმბოლო",
      show: "ჩვენება",
      hide: "დამალვა",
      loginBtn: "შესვლა",
      loggingIn: "შესვლა...",
      registerBtn: "რეგისტრაცია",
      registering: "ანგარიში იქმნება...",
      noAccount: "არ გაქვთ ანგარიში?",
      hasAccount: "უკვე გაქვთ ანგარიში?",
      registerLink: "რეგისტრაცია",
      loginLink: "შესვლა",
    },
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "en"; // Default: ინგლისური
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ka" : "en"));
  };

  const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}