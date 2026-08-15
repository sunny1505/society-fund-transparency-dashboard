import {
  getExpenses,
  addExpense as addExpenseData,
  updateExpense as updateExpenseData,
  deleteExpense as deleteExpenseData,
  getExpenseById as getExpenseByIdData,
} from "../data/expenses";

/*
|--------------------------------------------------------------------------
| Initialize Expense Data
|--------------------------------------------------------------------------
*/

export const initializeExpenseData = () => {
  try {
    return getExpenses();
  } catch (error) {
    console.error("Failed to initialize expense data:", error);
    return [];
  }
};

/*
|--------------------------------------------------------------------------
| Get All Expenses
|--------------------------------------------------------------------------
*/

export const fetchExpenses = () => {
  try {
    return getExpenses();
  } catch (error) {
    console.error("Failed to fetch expenses:", error);
    return [];
  }
};

/*
|--------------------------------------------------------------------------
| Get Expense By ID
|--------------------------------------------------------------------------
| IMPORTANT:
| EditExpense.jsx is using getExpenseById
|--------------------------------------------------------------------------
*/

export const getExpenseById = (id) => {
  try {
    return getExpenseByIdData(id);
  } catch (error) {
    console.error("Failed to fetch expense:", error);
    return null;
  }
};

/*
|--------------------------------------------------------------------------
| Alias - Fetch Expense By ID
|--------------------------------------------------------------------------
*/

export const fetchExpenseById = (id) => {
  return getExpenseById(id);
};

/*
|--------------------------------------------------------------------------
| Add Expense
|--------------------------------------------------------------------------
*/

export const addExpense = (expenseData) => {
  try {
    return addExpenseData(expenseData);
  } catch (error) {
    console.error("Failed to add expense:", error);
    throw error;
  }
};

/*
|--------------------------------------------------------------------------
| Update Expense
|--------------------------------------------------------------------------
*/

export const updateExpense = (id, expenseData) => {
  try {
    return updateExpenseData(id, expenseData);
  } catch (error) {
    console.error("Failed to update expense:", error);
    throw error;
  }
};

/*
|--------------------------------------------------------------------------
| Delete Expense
|--------------------------------------------------------------------------
*/

export const deleteExpense = (id) => {
  try {
    return deleteExpenseData(id);
  } catch (error) {
    console.error("Failed to delete expense:", error);
    throw error;
  }
};

/*
|--------------------------------------------------------------------------
| Total Expenses
|--------------------------------------------------------------------------
*/

export const getTotalExpenses = (expenses = []) => {
  return expenses.reduce((total, expense) => {
    return total + Number(expense.amount || 0);
  }, 0);
};

/*
|--------------------------------------------------------------------------
| Monthly Expenses
|--------------------------------------------------------------------------
*/

export const getMonthlyExpenses = (
  expenses = [],
  month,
  year
) => {
  return expenses
    .filter((expense) => {
      if (!expense.date) return false;

      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === month &&
        expenseDate.getFullYear() === year
      );
    })
    .reduce((total, expense) => {
      return total + Number(expense.amount || 0);
    }, 0);
};

/*
|--------------------------------------------------------------------------
| Yearly Expenses
|--------------------------------------------------------------------------
*/

export const getYearlyExpenses = (
  expenses = [],
  year
) => {
  return expenses
    .filter((expense) => {
      if (!expense.date) return false;

      const expenseDate = new Date(expense.date);

      return expenseDate.getFullYear() === year;
    })
    .reduce((total, expense) => {
      return total + Number(expense.amount || 0);
    }, 0);
};

/*
|--------------------------------------------------------------------------
| Expense Category Summary
|--------------------------------------------------------------------------
*/

export const getExpenseCategorySummary = (
  expenses = []
) => {
  return expenses.reduce((summary, expense) => {
    const category = expense.category || "Other";

    if (!summary[category]) {
      summary[category] = 0;
    }

    summary[category] += Number(expense.amount || 0);

    return summary;
  }, {});
};

/*
|--------------------------------------------------------------------------
| Budget Vs Actual
|--------------------------------------------------------------------------
*/

export const getBudgetVsActual = (
  expenses = [],
  budgets = {}
) => {
  const actual = getExpenseCategorySummary(expenses);

  const categories = new Set([
    ...Object.keys(budgets),
    ...Object.keys(actual),
  ]);

  return Array.from(categories).map((category) => {
    const budget = Number(budgets[category] || 0);
    const spent = Number(actual[category] || 0);

    return {
      category,
      budget,
      actual: spent,
      remaining: budget - spent,
      exceeded: spent > budget,
    };
  });
};