// src/data/expenses.js

const STORAGE_KEY = "society_expenses";

// Initial demo data
const initialExpenses = [
  {
    id: 1,
    title: "Security Guard Payment",
    category: "Security",
    vendor: "ABC Security Services",
    amount: 25000,
    date: "2026-08-01",
    paymentMethod: "Bank Transfer",
    status: "Paid",
    description: "Monthly security service payment",
    invoice: null,
    createdAt: "2026-08-01T10:00:00.000Z",
  },
  {
    id: 2,
    title: "Cleaning Services",
    category: "Cleaning",
    vendor: "Clean Pro Services",
    amount: 12000,
    date: "2026-08-03",
    paymentMethod: "UPI",
    status: "Paid",
    description: "Monthly cleaning charges",
    invoice: null,
    createdAt: "2026-08-03T10:00:00.000Z",
  },
  {
    id: 3,
    title: "Electricity Bill",
    category: "Utilities",
    vendor: "Electricity Department",
    amount: 18500,
    date: "2026-08-05",
    paymentMethod: "Online",
    status: "Paid",
    description: "Common area electricity bill",
    invoice: null,
    createdAt: "2026-08-05T10:00:00.000Z",
  },
  {
    id: 4,
    title: "Plumbing Repair",
    category: "Repairs",
    vendor: "Raj Plumbing Works",
    amount: 7500,
    date: "2026-08-07",
    paymentMethod: "Cash",
    status: "Pending",
    description: "Pipeline repair work",
    invoice: null,
    createdAt: "2026-08-07T10:00:00.000Z",
  },
  {
    id: 5,
    title: "Maintenance Work",
    category: "Maintenance",
    vendor: "Society Maintenance Team",
    amount: 10000,
    date: "2026-08-09",
    paymentMethod: "Bank Transfer",
    status: "Paid",
    description: "Monthly maintenance work",
    invoice: null,
    createdAt: "2026-08-09T10:00:00.000Z",
  },
];

/**
 * Get expenses from localStorage
 */
export const getExpenses = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(initialExpenses)
      );

      return initialExpenses;
    }

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : initialExpenses;
  } catch (error) {
    console.error("Error loading expenses:", error);
    return initialExpenses;
  }
};

/**
 * Save complete expense list
 */
export const saveExpenses = (expenses) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(expenses)
  );

  return expenses;
};

/**
 * Add expense
 */
export const addExpense = (expense) => {
  const expenses = getExpenses();

  const newExpense = {
    ...expense,
    id: Date.now(),
    createdAt: new Date().toISOString(),
  };

  const updatedExpenses = [
    newExpense,
    ...expenses,
  ];

  saveExpenses(updatedExpenses);

  return newExpense;
};

/**
 * Get expense by ID
 */
export const getExpenseById = (id) => {
  const expenses = getExpenses();

  return expenses.find(
    (expense) => String(expense.id) === String(id)
  );
};

/**
 * Update expense
 */
export const updateExpense = (id, updatedData) => {
  const expenses = getExpenses();

  const updatedExpenses = expenses.map((expense) =>
    String(expense.id) === String(id)
      ? {
          ...expense,
          ...updatedData,
          id: expense.id,
          updatedAt: new Date().toISOString(),
        }
      : expense
  );

  saveExpenses(updatedExpenses);

  return getExpenseById(id);
};

/**
 * Delete expense
 */
export const deleteExpense = (id) => {
  const expenses = getExpenses();

  const updatedExpenses = expenses.filter(
    (expense) =>
      String(expense.id) !== String(id)
  );

  saveExpenses(updatedExpenses);

  return true;
};

/**
 * Initialize expense data
 */
export const initializeExpenseData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialExpenses)
    );
  }

  return getExpenses();
};

/**
 * Clear all expenses
 */
export const clearExpenses = () => {
  localStorage.removeItem(STORAGE_KEY);
};

/**
 * Export default
 *
 * Important:
 * MonthlyReport.jsx agar
 * import expenses from "../../data/expenses"
 * use karta hai to ye export required hai.
 */
const expenses = getExpenses();

export default expenses;