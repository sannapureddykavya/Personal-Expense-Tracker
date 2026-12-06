# Personal Expense Tracker

## 1. Project Overview

The Personal Expense Tracker is a full-stack web application developed to help users manage their daily expenses, monitor their spending habits, and track their monthly budgets.

Users can add, view, edit, and delete expenses. They can also search and filter expenses based on categories and dates.

The application uses React.js for the frontend, Java Spring Boot for the backend, and MySQL for database management.

## 2. Technologies Used

- **React.js:** Used for frontend development to create a dynamic and interactive user interface with reusable components.
- **Java:** Used for backend programming to implement the application's logic using object-oriented programming concepts.
- **Spring Boot:** Used to develop REST APIs and establish communication between the frontend and backend.
- **MySQL:** Used as the database to store and manage expense records permanently.
- **HTML and CSS:** Used to structure the web pages and style the application to make it user-friendly.
- **JavaScript:** Used to handle frontend functionality, user interactions, and communication with backend APIs.

## 3. Features Completed

- Add new expenses with title, amount, category, date, and description.
- View all expenses.
- Edit existing expenses.
- Delete expenses.
- Search expenses by title.
- Filter expenses by category.
- Filter expenses using a date range.
- View expense summaries.
- Set and monitor monthly budgets.
- Form validation for required fields and invalid inputs.
- Store expense records in MySQL.
- Retrieve saved expenses from the backend when the application loads.

## 4. Project Structure

```text
Personal Expense Tracker/
│
├── backend/
│   └── expense-tracker/
│       └── src/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── services/
│       └── App.js
│
├── screenshots/
│   ├── dashboard.png.png
│   ├── ExpenseSummary.png.png
│   ├── Using filters.png.png
│   └── ...
│
├── .gitignore
└── README.md
```

## 5. Prerequisites

Install the following before running the application:

- Java JDK
- Node.js and npm
- MySQL
- Git

## 6. Database Setup

1. Start your MySQL server.
2. Create the database:

```sql
CREATE DATABASE expense_tracker;
```

3. Configure your database credentials using environment variables.

For Windows PowerShell:

```powershell
$env:DB_USERNAME="expense_user"
$env:DB_PASSWORD="your_mysql_password"
```

The backend reads these values from `application.properties`.

The database tables are created automatically by Hibernate when the backend starts.

## 7. How to Run the Application

### Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend/expense-tracker
```

Set the database environment variables as explained above.

Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

### Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Frontend URL: `http://localhost:3000`

Keep both frontend and backend running while using the application.

## 8. REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/expenses` | Add a new expense |
| GET | `/api/expenses` | Retrieve all expenses |
| PUT | `/api/expenses/{id}` | Update an existing expense |
| DELETE | `/api/expenses/{id}` | Delete an expense |

## 9. Independent Thinking Questions

### Q1. What assumptions did you make while developing the application?

- Initially, I decided to use React.js for frontend development and Java Spring Boot for the backend. I also took assistance from AI tools while developing and integrating the backend.
- I initially assumed that setting a monthly budget would allow users to add expenses only for that particular month. During development, I realized that users should also be able to add expenses for any month, even after setting a budget.
- I assumed that users should be able to manage their expenses through separate add, edit, and delete operations.
- I also assumed that searching and filtering expenses would make expense tracking easier for users.

### Q2. How would you handle a user entering the same expense twice?

I would check whether an expense with the same title, amount, category, and date already exists. If a possible duplicate is found, I would display a confirmation message asking the user whether they want to continue adding it.

This approach helps avoid accidental duplicate entries while still allowing users to record legitimate expenses that happen to have the same details.

### Q3. What should happen when the monthly budget is reduced below the amount already spent?

I would allow the user to reduce the budget but display a warning that the current spending has exceeded the newly set budget.

The application should show the exceeded amount clearly and indicate that the user is over budget rather than deleting or modifying existing expenses.

### Q4. What would you improve if you had another two days?

If I had another two days, I would focus on improving the frontend design to make it look more modern, attractive, and user-friendly.

I would also work on improving the overall user experience and making the dashboard more visually appealing.

### Q5. What was the most challenging part of the assignment, and how did you resolve it?

The most challenging part for me was connecting the React frontend with the Java Spring Boot backend.

Initially, I faced difficulties with API communication and making sure that the data entered in React was correctly saved and retrieved from the database.

I resolved these issues by understanding REST API operations, configuring CORS, testing the backend APIs using Thunder Client, and integrating the APIs with React using fetch.

This helped me understand how frontend and backend applications communicate in a full-stack project.

## 10. Known Issues and Incomplete Features

- Monthly budget values are currently maintained in React state and are not permanently stored in MySQL. They may reset when the page is refreshed.
- The application currently does not include user authentication or multiple user accounts.
- The frontend design can be further improved to provide a more modern user experience.

## 11. Testing Evidence

The application was tested for the following operations:

- Adding expenses.
- Viewing saved expenses.
- Editing existing expenses.
- Deleting expenses.
- Searching and filtering expenses.
- Form validation.
- Viewing expense summaries.
- Setting and monitoring the monthly budget.

### Application Screenshots

#### Dashboard

![Dashboard](screenshots/dashboard.png.png)

#### Adding Expenses and Monthly Budget

![Adding Expenses and Monthly Budget](screenshots/Budget%20and%20adding%20expense.png.png)

#### Expense Summary

![Expense Summary](screenshots/ExpenseSummary.png.png)

#### Expense List

![Expense List](screenshots/List%20of%20expenses.png)

#### Search and Filters

![Search and Filters](screenshots/Using%20filters.png.png)

#### Form Validation

![Form Validation](screenshots/Formvalidation.png.png)

#### Deleting Expenses

![Deleting Expenses](screenshots/DeletingExpense.png.png)

## Testing

Detailed test scenarios, expected results, actual results, and screenshots are documented in [TESTING.md](TESTING.md).

## 12. Author

**Kavya Sannapureddy**

**Project:** Personal Expense Tracker