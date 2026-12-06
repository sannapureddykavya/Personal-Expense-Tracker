const API_URL = "http://localhost:8080/api/expenses";

// Get all expenses
export const getExpenses = async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error(`Failed to fetch expenses: ${response.status}`);
    }
    return response.json();
};

// Add an expense
export const addExpense = async (expense) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(expense)
    });
    if (!response.ok) {
        throw new Error(`Failed to add expense: ${response.status}`);
    }
    return response.json();
};

// Update an expense
export const updateExpense = async (id, expense) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(expense)
    });
    if (!response.ok) {
        throw new Error(`Failed to update expense: ${response.status}`);
    }
    return response.json();
};

// Delete an expense
export const deleteExpense = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    if (!response.ok) {
        throw new Error(`Failed to delete expense: ${response.status}`);
    }
    return response.text();
};
