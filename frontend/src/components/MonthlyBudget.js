import { useState } from "react";

function MonthlyBudget({ expenses = [], monthlyBudgets = {}, onBudgetChange }) {
    const [selectedMonth, setSelectedMonth] = useState(() =>
        new Date().toISOString().slice(0, 7)
    );
    const [budgetError, setBudgetError] = useState('');

    const monthlySpent = expenses
        .filter((item) => item.date && item.date.startsWith(selectedMonth))
        .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const currentBudget = monthlyBudgets[selectedMonth] ?? '';
    const budgetValue = Number(currentBudget);
    const hasBudget = currentBudget !== '' && budgetValue > 0;
    const remainingBudget = hasBudget ? budgetValue - monthlySpent : 0;
    const isOverBudget = hasBudget && monthlySpent > budgetValue;
    const usagePercent = hasBudget
        ? Math.min((monthlySpent / budgetValue) * 100, 100)
        : 0;

    const savedBudgetEntries = Object.entries(monthlyBudgets)
        .filter(([, value]) => value !== '' && Number(value) > 0)
        .sort(([monthA], [monthB]) => monthB.localeCompare(monthA));

    return (
        <div className="monthly-budget">
            <h2>Monthly Budget</h2>

            <div className="budget-controls">
                <input
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => {
                        setSelectedMonth(e.target.value);
                        setBudgetError('');
                    }}
                    title="Select Month"
                />
                <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Set monthly budget (₹)"
                    value={currentBudget}
                    onKeyDown={(e) => {
                        if (e.key === '-') {
                            e.preventDefault();
                            setBudgetError('Budget should not be negative.');
                            return;
                        }
                        if (['+', 'e', 'E'].includes(e.key)) {
                            e.preventDefault();
                        }
                    }}
                    onChange={(e) => {
                        const value = e.target.value;
                        if (value === '') {
                            setBudgetError('');
                            onBudgetChange(selectedMonth, '');
                            return;
                        }
                        if (Number(value) < 0) {
                            setBudgetError('Budget should not be negative.');
                            return;
                        }
                        setBudgetError('');
                        onBudgetChange(selectedMonth, value);
                    }}
                />
            </div>

            {budgetError && (
                <div className="budget-warning" role="alert">
                    ⚠️ {budgetError}
                </div>
            )}

            {hasBudget && (
                <>
                    <div className="summary-cards">
                        <div className="summary-card">
                            <h3>Spent ({selectedMonth})</h3>
                            <h1>₹{monthlySpent.toFixed(2)}</h1>
                        </div>
                        <div className="summary-card">
                            <h3>Remaining Budget</h3>
                            <h1 className={isOverBudget ? 'over-budget' : ''}>
                                {isOverBudget ? '⚠️ ' : ''}₹{remainingBudget.toFixed(2)}
                            </h1>
                        </div>
                    </div>

                    <div className="budget-progress">
                        <div
                            className={`budget-progress-bar ${isOverBudget ? 'over-budget' : ''}`}
                            style={{ width: `${usagePercent}%` }}
                        />
                    </div>
                </>
            )}

            {isOverBudget && (
                <div className="budget-warning" role="alert">
                    ⚠️ Warning: Monthly spending (₹{monthlySpent.toFixed(2)}) has exceeded your
                    budget (₹{budgetValue.toFixed(2)}) by ₹
                    {(monthlySpent - budgetValue).toFixed(2)}!
                </div>
            )}

            {savedBudgetEntries.length > 0 && (
                <div className="saved-budgets">
                    <h3>Saved Monthly Budgets</h3>
                    <div className="saved-budget-list">
                        {savedBudgetEntries.map(([month, value]) => {
                            const budgetNum = Number(value);
                            const spentForMonth = expenses
                                .filter((item) => item.date && item.date.startsWith(month))
                                .reduce((sum, item) => sum + Number(item.amount || 0), 0);
                            const remaining = budgetNum - spentForMonth;
                            const over = spentForMonth > budgetNum;
                            const isActive = month === selectedMonth;

                            return (
                                <button
                                    type="button"
                                    key={month}
                                    className={`saved-budget-item ${isActive ? 'active' : ''}`}
                                    onClick={() => {
                                        setSelectedMonth(month);
                                        setBudgetError('');
                                    }}
                                >
                                    <span className="saved-budget-month">{month}</span>
                                    <span>Budget: ₹{budgetNum.toFixed(2)}</span>
                                    <span>Spent: ₹{spentForMonth.toFixed(2)}</span>
                                    <span className={over ? 'over-budget' : ''}>
                                        {over ? '⚠️ ' : ''}Remaining: ₹{remaining.toFixed(2)}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

export default MonthlyBudget;
