function ExpenseSummary({ expenses = [] }) {
    const totalAmount = expenses.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
    );

    const totalCount = expenses.length;

    const categoryTotals = expenses.reduce((acc, item) => {
        const category = item.category || 'Other';
        acc[category] = (acc[category] || 0) + Number(item.amount || 0);
        return acc;
    }, {});

    const categoryEntries = Object.entries(categoryTotals).sort(
        (a, b) => b[1] - a[1]
    );

    const highestCategory = categoryEntries.length > 0 ? categoryEntries[0] : null;

    return (
        <div className="summary">
            <h2>Expense Summary</h2>

            <div className="summary-cards">
                <div className="summary-card">
                    <h3>Total Amount Spent</h3>
                    <h1>₹{totalAmount.toFixed(2)}</h1>
                </div>

                <div className="summary-card">
                    <h3>Total Expenses</h3>
                    <h1>{totalCount}</h1>
                </div>

                <div className="summary-card">
                    <h3>Highest Spending Category</h3>
                    <h1>
                        {highestCategory
                            ? `${highestCategory[0]} (₹${highestCategory[1].toFixed(2)})`
                            : 'N/A'}
                    </h1>
                </div>
            </div>

            <div className="category-summary">
                <h3>Spending by Category</h3>
                {categoryEntries.length === 0 ? (
                    <p className="muted-text">No expenses added yet.</p>
                ) : (
                    <>
                        {totalAmount > 0 && (
                            <div className="category-bar" aria-label="Category spending breakdown">
                                {categoryEntries.map(([category, amount]) => {
                                    const pct = (amount / totalAmount) * 100;
                                    const slug = category.toLowerCase();
                                    return (
                                        <div
                                            key={category}
                                            className={`category-bar-segment cat-${slug}`}
                                            style={{ width: `${pct}%` }}
                                            title={`${category}: ₹${amount.toFixed(2)} (${pct.toFixed(1)}%)`}
                                        />
                                    );
                                })}
                            </div>
                        )}
                        <ul className="category-list">
                            {categoryEntries.map(([category, amount]) => {
                                const pct = totalAmount > 0 ? (amount / totalAmount) * 100 : 0;
                                const slug = category.toLowerCase();
                                return (
                                    <li key={category} className={`cat-${slug}`}>
                                        <span>{category}</span>
                                        <strong>
                                            ₹{amount.toFixed(2)} ({pct.toFixed(0)}%)
                                        </strong>
                                    </li>
                                );
                            })}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );
}

export default ExpenseSummary;
