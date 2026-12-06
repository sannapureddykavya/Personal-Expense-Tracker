import './App.css';
import Navbar from './components/Navbar';
import ExpenseSummary from './components/ExpenseSummary';
import MonthlyBudget from './components/MonthlyBudget';
import Expenseform from './components/Expenseform';
import ExpenseList from './components/ExpenseList';

import { useState, useEffect, useCallback } from "react";

import {
  getExpenses,
  addExpense as saveExpense,
  updateExpense as saveUpdatedExpense,
  deleteExpense as removeExpense
} from "./services/expenseService";

function App() {

  const [expense, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState('connecting');
  const [toast, setToast] = useState(null);
  const [monthlyBudgets, setMonthlyBudgets] = useState(() => {
    try {
      const saved = localStorage.getItem('monthlyBudgets');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Load expenses from backend when application starts
  useEffect(() => {
    async function loadExpenses() {
      setIsLoading(true);
      setSyncStatus('connecting');
      try {
        const data = await getExpenses();
        setExpenses(Array.isArray(data) ? data : []);
        setSyncStatus('synced');
      } catch (error) {
        console.error("Error loading expenses:", error);
        setSyncStatus('offline');
      } finally {
        setIsLoading(false);
      }
    }

    loadExpenses();
  }, []);

  // Add expense
  async function addExpense(newExpense) {
    try {
      const savedExpense = await saveExpense(newExpense);
      setExpenses(prev => {
        const exists = prev.some(item => String(item.id) === String(savedExpense.id));
        return exists
          ? prev.map(item => (String(item.id) === String(savedExpense.id) ? savedExpense : item))
          : [...prev, savedExpense];
      });
      setSyncStatus('synced');
      showToast("Expense added successfully.", "success");
    } catch (error) {
      console.error("Error adding expense:", error);
      setSyncStatus('offline');
      showToast("Unable to add expense.", "error");
    }
  }

  // Delete expense
  async function deleteExpense(id) {
    try {
      await removeExpense(id);

      setExpenses(prev =>
        prev.filter(item => item.id !== id)
      );
      setEditingExpense(prev => (prev && prev.id === id ? null : prev));
      setSyncStatus('synced');
      showToast("Expense deleted.", "success");
    } catch (error) {
      console.error("Error deleting expense:", error);
      setSyncStatus('offline');
      showToast("Unable to delete expense.", "error");
    }
  }

  // Select expense for editing
  function editExpense(id) {
    const selectedExpense = expense.find(
      item => item.id === id
    );

    if (selectedExpense) {
      setEditingExpense({ ...selectedExpense });
      document.querySelector('.expense-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Update expense
  async function updateExpense(updatedExpense) {
    try {
      const savedExpense = await saveUpdatedExpense(
        updatedExpense.id,
        updatedExpense
      );

      const mergedExpense = {
        ...updatedExpense,
        ...(savedExpense && typeof savedExpense === 'object' ? savedExpense : {}),
        id: savedExpense?.id ?? updatedExpense.id
      };

      setExpenses(prev => {
        const updated = prev.map(item =>
          String(item.id) === String(updatedExpense.id)
            ? mergedExpense
            : item
        );
        const seen = new Set();
        return updated.filter(item => {
          const key = String(item.id);
          if (seen.has(key)) {
            return false;
          }
          seen.add(key);
          return true;
        });
      });

      setEditingExpense(null);
      setSyncStatus('synced');
      showToast("Expense updated successfully.", "success");

    } catch (error) {
      console.error("Error updating expense:", error);
      setSyncStatus('offline');
      showToast("Unable to update expense.", "error");
    }
  }

  // Monthly budget
  useEffect(() => {
    try {
      localStorage.setItem('monthlyBudgets', JSON.stringify(monthlyBudgets));
    } catch (error) {
      console.error("Error saving monthly budgets:", error);
    }
  }, [monthlyBudgets]);

  function handleBudgetChange(month, value) {
    setMonthlyBudgets(prev => ({
      ...prev,
      [month]: value
    }));
  }

  // Search and filters
  const filteredExpenses = expense.filter(item => {

    const matchesSearch = (item.title || '')
      .toLowerCase()
      .includes((search || '').toLowerCase());

    const matchesCategory =
      selectedCategory === '' ||
      item.category === selectedCategory;

    const matchesStartDate =
      startDate === '' || (item.date || '') >= startDate;

    const matchesEndDate =
      endDate === '' || (item.date || '') <= endDate;

    return matchesSearch &&
      matchesCategory &&
      matchesStartDate &&
      matchesEndDate;

  }).sort((a, b) =>
    (b.date || '').localeCompare(a.date || '') || (b.id || 0) - (a.id || 0)
  );

  return (
    <div className="App">

      <Navbar syncStatus={syncStatus} />

      {toast && (
        <div className={`toast toast-${toast.type}`} role="status">
          <span>{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToast(null)}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      <div className="container">

        <ExpenseSummary expenses={expense} />

        <div className="dashboard-grid">
          <MonthlyBudget
            expenses={expense}
            monthlyBudgets={monthlyBudgets}
            onBudgetChange={handleBudgetChange}
          />

          <Expenseform
            onAddExpense={addExpense}
            onUpdateExpense={updateExpense}
            editingExpense={editingExpense}
            onCancelEdit={() => setEditingExpense(null)}
            onNotify={showToast}
            expenses={expense}
            monthlyBudgets={monthlyBudgets}
          />
        </div>

        <ExpenseList
          expenses={filteredExpenses}
          hasAnyExpenses={expense.length > 0}
          isLoading={isLoading}
          onDeleteExpense={deleteExpense}
          onEditExpense={editExpense}
          onNotify={showToast}
          search={search}
          setSearch={setSearch}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
        />

      </div>
    </div>
  );
}

export default App;
