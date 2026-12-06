function ExpenseList({
    expenses = [],
    hasAnyExpenses = false,
    isLoading = false,
    onDeleteExpense,
    onEditExpense,
    onNotify,
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    startDate,
    setStartDate,
    endDate,
    setEndDate
}) {
    function formatLocalDate(dateObj) {
        const year = dateObj.getFullYear();
        const month = String(dateObj.getMonth() + 1).padStart(2, '0');
        const day = String(dateObj.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    const now = new Date();
    const today = formatLocalDate(now);
    const thisMonthStart = `${today.slice(0, 7)}-01`;
    const thisMonthEnd = formatLocalDate(
        new Date(now.getFullYear(), now.getMonth() + 1, 0)
    );
    const last7Date = new Date(now);
    last7Date.setDate(last7Date.getDate() - 6);
    const last7Start = formatLocalDate(last7Date);

    const isAllTime = !startDate && !endDate && !search && !selectedCategory;
    const isThisMonth = startDate === thisMonthStart && endDate === thisMonthEnd;
    const isLast7Days = startDate === last7Start && endDate === today;

    function handleExportCsv() {
        if (expenses.length === 0) {
            return;
        }
        const headers = ['Title', 'Category', 'Amount', 'Date', 'Description'];
        const rows = expenses.map((item) => [
            `"${String(item.title || '').replace(/"/g, '""')}"`,
            `"${String(item.category || '').replace(/"/g, '""')}"`,
            Number(item.amount || 0).toFixed(2),
            item.date || '',
            `"${String(item.description || '').replace(/"/g, '""')}"`
        ]);
        const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `expenses-${today}.csv`;
        link.click();
        URL.revokeObjectURL(url);
        onNotify?.('Expenses exported to CSV.', 'success');
    }

    return (
        <div className="expense-list">
            <div className="list-header">
                <h2>Recent Expenses</h2>
                <button
                    type="button"
                    className="export-btn"
                    onClick={handleExportCsv}
                    disabled={expenses.length === 0}
                >
                    Export CSV
                </button>
            </div>

            <div className="quick-filters">
                <button
                    type="button"
                    className={`quick-chip ${isAllTime ? 'active' : ''}`}
                    onClick={() => {
                        setSearch('');
                        setSelectedCategory('');
                        setStartDate('');
                        setEndDate('');
                    }}
                >
                    All Time
                </button>
                <button
                    type="button"
                    className={`quick-chip ${isThisMonth ? 'active' : ''}`}
                    onClick={() => {
                        setSearch('');
                        setSelectedCategory('');
                        setStartDate(thisMonthStart);
                        setEndDate(thisMonthEnd);
                    }}
                >
                    This Month
                </button>
                <button
                    type="button"
                    className={`quick-chip ${isLast7Days ? 'active' : ''}`}
                    onClick={() => {
                        setSearch('');
                        setSelectedCategory('');
                        setStartDate(last7Start);
                        setEndDate(today);
                    }}
                >
                    Last 7 Days
                </button>
            </div>

            <div className="filters">
                <input
                    type="text"
                    placeholder="Search expenses by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="">All Categories</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Bills">Bills</option>
                    <option value="Other">Other</option>
                </select>
                <label className="date-filter">
                    <span>From</span>
                    <input
                        type="date"
                        value={startDate}
                        max={endDate || undefined}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (endDate && value && value > endDate) {
                                return;
                            }
                            setStartDate(value);
                        }}
                        title="From Date"
                    />
                </label>
                <label className="date-filter">
                    <span>To</span>
                    <input
                        type="date"
                        value={endDate}
                        min={startDate || undefined}
                        onChange={(e) => {
                            const value = e.target.value;
                            if (startDate && value && value < startDate) {
                                return;
                            }
                            setEndDate(value);
                        }}
                        title="To Date"
                    />
                </label>
            </div>

            {isLoading ? (
                <div className="empty-state">
                    <p>Loading expenses...</p>
                </div>
            ) : expenses.length === 0 ? (
                <div className="empty-state">
                    <p>
                        {hasAnyExpenses
                            ? "No expenses match your current search or filters."
                            : "No expenses recorded yet. Add your first expense using the form above."}
                    </p>
                    {hasAnyExpenses && (
                        <button
                            type="button"
                            className="clear-filters-btn"
                            onClick={() => {
                                setSearch('');
                                setSelectedCategory('');
                                setStartDate('');
                                setEndDate('');
                            }}
                        >
                            Clear Filters
                        </button>
                    )}
                </div>
            ) : (
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {expenses.map((expense) => {
                                const categoryName = expense.category || 'Other';
                                const categorySlug = categoryName.toLowerCase();
                                return (
                                    <tr key={expense.id}>
                                        <td data-label="Title">{expense.title}</td>
                                        <td data-label="Category">
                                            <span className={`category-badge cat-${categorySlug}`}>
                                                {categoryName}
                                            </span>
                                        </td>
                                        <td data-label="Amount">₹{Number(expense.amount).toFixed(2)}</td>
                                        <td data-label="Date">{expense.date}</td>
                                        <td data-label="Actions" className="actions-cell">
                                            <button
                                                className="edit-btn"
                                                onClick={() => onEditExpense(expense.id)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="delete-btn"
                                                onClick={() => {
                                                    if (
                                                        window.confirm(
                                                            `Are you sure you want to delete "${expense.title}" (₹${Number(expense.amount).toFixed(2)})?`
                                                        )
                                                    ) {
                                                        onDeleteExpense(expense.id);
                                                    }
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ExpenseList;
