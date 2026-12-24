import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import TopHeader from '../components/TopHeader';
import StatCards from '../components/StatCards';
import MonthlyBarChart from '../components/MonthlyBarChart';
import CategoryBreakdown from '../components/CategoryBreakdown';
import TransactionList from '../components/TransactionList';
import SavingsGoals from '../components/SavingsGoals';
import QuickAddModal from '../components/QuickAddModal';
import BudgetWarning from '../components/BudgetWarning';

const TAB_META = {
  overview: { title: 'მიმოხილვა', subtitle: 'თქვენი ფინანსური სურათი ერთ ეკრანზე' },
  transactions: { title: 'ტრანზაქციები', subtitle: 'ყველა შემოსავლისა და ხარჯის სრული ისტორია' },
  analytics: { title: 'ანალიტიკა', subtitle: 'ვიზუალური სტატისტიკა და კატეგორიების ანალიზი' },
  goals: { title: 'დაზოგვის მიზნები', subtitle: 'დაგეგმეთ და აკონტროლეთ თქვენი მიზნები' },
  budget: { title: 'ბიუჯეტის კონტროლი', subtitle: 'ლიმიტების მართვა და გაფრთხილებები' },
};

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      const res = await api.get('/transactions');
      setTransactions(Array.isArray(res.data) ? res.data : res.data?.items || []);
    } catch (err) {
      console.error('Failed to load transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAddTransaction = async (payload) => {
    await api.post('/transactions', payload);
    await fetchTransactions();
  };

  const handleDeleteTransaction = async (id) => {
    await api.delete(`/transactions/${id}`);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleExportCSV = () => {
    const header = 'ID,Type,Category,Amount,Date,Description\n';
    const rows = transactions
      .map((t) => `${t.id},${t.type},${t.category},${t.amount},${t.date || ''},"${t.description || ''}"`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expense-tracker-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const meta = TAB_META[activeTab] || TAB_META.overview;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={logout}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <TopHeader
          title={meta.title}
          subtitle={meta.subtitle}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenMenu={() => setSidebarOpen(true)}
          onQuickAdd={() => setModalOpen(true)}
          onExport={handleExportCSV}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6 animate-fade-in">
          {loading ? (
            <div className="py-20 text-center text-slate-400 animate-pulse-soft">
              იტვირთება მონაცემები...
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <>
                  <StatCards transactions={transactions} />
                  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    <div className="xl:col-span-2">
                      <MonthlyBarChart transactions={transactions} />
                    </div>
                    <div>
                      <CategoryBreakdown transactions={transactions} />
                    </div>
                  </div>
                  <TransactionList
                    transactions={transactions.slice(0, 8)}
                    onDelete={handleDeleteTransaction}
                    searchQuery={searchQuery}
                  />
                </>
              )}

              {activeTab === 'transactions' && (
                <TransactionList
                  transactions={transactions}
                  onDelete={handleDeleteTransaction}
                  searchQuery={searchQuery}
                />
              )}

              {activeTab === 'analytics' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <MonthlyBarChart transactions={transactions} />
                  <CategoryBreakdown transactions={transactions} />
                </div>
              )}

              {activeTab === 'goals' && <SavingsGoals />}

              {activeTab === 'budget' && (
                <div className="space-y-6">
                  <BudgetWarning />
                  <CategoryBreakdown transactions={transactions} />
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <QuickAddModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddTransaction}
      />
    </div>
  );
}