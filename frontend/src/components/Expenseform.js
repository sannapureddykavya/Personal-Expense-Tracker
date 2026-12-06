
import { useState, useEffect } from "react";

function Expenseform({
    onAddExpense,
    onUpdateExpense,
    editingExpense,
    onCancelEdit,
    onNotify,
    expenses = [],
    monthlyBudgets = {}
}) {

    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [date, setDate] = useState('');
    const [description, setDescription] = useState('');
    const [amountError, setAmountError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (editingExpense) {
            setTitle(editingExpense.title || '');
            setAmount(editingExpense.amount ?? '');
            setCategory(editingExpense.category || '');
            setDate(editingExpense.date || '');
            setDescription(editingExpense.description || '');
        } else {
            setTitle('');
            setAmount('');
            setCategory('');
            setDate('');
            setDescription('');
            setAmountError('');
        }
    }, [editingExpense]);

    const selectedMonth = date ? date.slice(0, 7) : '';
    const monthBudget = selectedMonth ? Number(monthlyBudgets[selectedMonth]) : 0;
    const hasMonthBudget = Boolean(selectedMonth && monthBudget > 0);
    const hasAnyBudget = Object.values(monthlyBudgets).some(
        (value) => value !== '' && Number(value) > 0
    );

    async function handleSubmit(e) {
        e.preventDefault();
        if (isSubmitting) {
            return;
        }
        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            setAmountError("Amount should be greater than zero.");
            onNotify?.("Please enter an amount greater than zero.", "error");
            return;
        }
        if (title.trim() === "") {
            onNotify?.("Please enter an expense title.", "error");
            return;
        }
        if (!editingExpense && !hasMonthBudget) {
            onNotify?.(
                `Please set a monthly budget for ${selectedMonth || 'this month'} before adding an expense.`,
                "error"
            );
            return;
        }

        const normalizedTitle = title.trim().toLowerCase();
        const isDuplicate = expenses.some(
            (item) =>
                (!editingExpense || String(item.id) !== String(editingExpense.id)) &&
                (item.title || '').trim().toLowerCase() === normalizedTitle &&
                Number(item.amount) === Number(amount) &&
                (item.category || '') === category &&
                (item.date || '') === date
        );
        if (isDuplicate) {
            onNotify?.("Duplicate expense is not allowed.", "error");
            return;
        }

        const updatedExpense = {
            ...(editingExpense ? { id: editingExpense.id } : {}),
            title: title.trim(),
            amount: Number(amount),
            category: category,
            date: date,
            description: description
        };

        setIsSubmitting(true);
        try {
            if (editingExpense) {
                await onUpdateExpense(updatedExpense);
            } else {
                await onAddExpense(updatedExpense);
            }

            setTitle('');
            setAmount('');
            setCategory('');
            setDate('');
            setDescription('');
            setAmountError('');
        } finally {
            setIsSubmitting(false);
        }
    }

    const existingMonthSpent = selectedMonth
        ? expenses
              .filter(
                  (item) =>
                      item.date &&
                      item.date.startsWith(selectedMonth) &&
                      (!editingExpense || item.id !== editingExpense.id)
              )
              .reduce((sum, item) => sum + Number(item.amount || 0), 0)
        : 0;
    const projectedMonthSpent = existingMonthSpent + Number(amount || 0);
    const willExceedBudget =
        monthBudget > 0 && Number(amount) > 0 && projectedMonthSpent > monthBudget;

    return (
        <div className="expense-form">
            <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>

            {!editingExpense && !hasAnyBudget && (
                <div className="budget-info">
                    ℹ️ Please set a monthly budget above before adding an expense.
                </div>
            )}

            {!editingExpense && selectedMonth && !hasMonthBudget && (
                <div className="budget-warning" role="alert">
                    ⚠️ Please set a monthly budget for {selectedMonth} before adding an expense.
                </div>
            )}

            {willExceedBudget && (
                <div className="budget-warning" role="alert">
                    ⚠️ Warning: This expense brings {selectedMonth} spending to ₹
                    {projectedMonthSpent.toFixed(2)}, exceeding your ₹
                    {monthBudget.toFixed(2)} budget by ₹
                    {(projectedMonthSpent - monthBudget).toFixed(2)}!
                </div>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Expense Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onKeyDown={(e) => {
                        if (e.key === '-') {
                            e.preventDefault();
                            setAmountError("Amount should be greater than zero.");
                            return;
                        }
                        if (['+', 'e', 'E'].includes(e.key)) {
                            e.preventDefault();
                        }
                    }}
                    onChange={(e) => {
                        const value = e.target.value;
                        if (value === '') {
                            setAmountError('');
                            setAmount('');
                            return;
                        }
                        if (Number(value) < 0) {
                            setAmountError("Amount should be greater than zero.");
                            return;
                        }
                        if (Number(value) <= 0) {
                            setAmountError("Amount should be greater than zero.");
                        } else {
                            setAmountError('');
                        }
                        setAmount(value);
                    }}
                    min="0.01"
                    step="0.01"
                    required
                />

                {amountError && (
                    <div className="budget-warning" role="alert">
                        ⚠️ {amountError}
                    </div>
                )}

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Bills">Bills</option>
                    <option value="Other">Other</option>
                </select>

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <div className="form-actions">
                    <button type="submit" disabled={isSubmitting}>
                        {editingExpense ? "Update Expense" : "Add Expense"}
                    </button>
                    {editingExpense && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancelEdit}
                        >
                            Cancel
                        </button>
                    )}
                </div>

            </form>
        </div>
    );
}

export default Expenseform;
