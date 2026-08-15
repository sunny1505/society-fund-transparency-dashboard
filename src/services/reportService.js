// src/services/reportService.js

const INCOME_KEYS = [
  "incomeData",
  "income",
  "incomes",
  "societyIncome",
];

const EXPENSE_KEYS = [
  "expenseData",
  "expense",
  "expenses",
  "societyExpenses",
];

/**
 * Safely read array from localStorage
 */
const getStoredArray = (keys) => {
  for (const key of keys) {
    try {
      const value = localStorage.getItem(key);

      if (!value) continue;

      const parsed = JSON.parse(value);

      if (Array.isArray(parsed)) {
        return parsed;
      }

      // Some applications store data inside an object
      if (parsed && Array.isArray(parsed.data)) {
        return parsed.data;
      }

      if (parsed && Array.isArray(parsed.items)) {
        return parsed.items;
      }
    } catch (error) {
      console.warn(`Unable to read localStorage key: ${key}`);
    }
  }

  return [];
};

/**
 * Convert amount safely to number
 */
export const getAmount = (item) => {
  if (!item) return 0;

  const possibleValues = [
    item.amount,
    item.totalAmount,
    item.paidAmount,
    item.value,
    item.price,
  ];

  for (const value of possibleValues) {
    if (value !== undefined && value !== null && value !== "") {
      const number = Number(String(value).replace(/[^0-9.-]+/g, ""));

      if (!Number.isNaN(number)) {
        return number;
      }
    }
  }

  return 0;
};

/**
 * Normalize date
 */
export const getItemDate = (item) => {
  if (!item) return null;

  const date =
    item.date ||
    item.paymentDate ||
    item.createdAt ||
    item.transactionDate ||
    item.expenseDate ||
    item.incomeDate;

  if (!date) return null;

  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

/**
 * Get all income records
 */
export const getReportIncome = () => {
  return getStoredArray(INCOME_KEYS);
};

/**
 * Get all expense records
 */
export const getReportExpenses = () => {
  return getStoredArray(EXPENSE_KEYS);
};

/**
 * Get all transactions
 */
export const getAllTransactions = () => {
  const incomes = getReportIncome().map((item) => ({
    ...item,
    transactionType: "Income",
    transactionAmount: getAmount(item),
    transactionDate: getItemDate(item),
  }));

  const expenses = getReportExpenses().map((item) => ({
    ...item,
    transactionType: "Expense",
    transactionAmount: getAmount(item),
    transactionDate: getItemDate(item),
  }));

  return [...incomes, ...expenses].sort((a, b) => {
    const dateA = a.transactionDate
      ? a.transactionDate.getTime()
      : 0;

    const dateB = b.transactionDate
      ? b.transactionDate.getTime()
      : 0;

    return dateB - dateA;
  });
};

/**
 * Monthly report
 */
export const getMonthlyReport = (year, month) => {
  const incomes = getReportIncome().filter((item) => {
    const date = getItemDate(item);

    if (!date) return false;

    return (
      date.getFullYear() === Number(year) &&
      date.getMonth() === Number(month)
    );
  });

  const expenses = getReportExpenses().filter((item) => {
    const date = getItemDate(item);

    if (!date) return false;

    return (
      date.getFullYear() === Number(year) &&
      date.getMonth() === Number(month)
    );
  });

  const totalIncome = incomes.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  const totalExpense = expenses.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  return {
    incomes,
    expenses,
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  };
};

/**
 * Annual report
 */
export const getAnnualReport = (year) => {
  const incomes = getReportIncome().filter((item) => {
    const date = getItemDate(item);

    return date && date.getFullYear() === Number(year);
  });

  const expenses = getReportExpenses().filter((item) => {
    const date = getItemDate(item);

    return date && date.getFullYear() === Number(year);
  });

  const totalIncome = incomes.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  const totalExpense = expenses.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  return {
    incomes,
    expenses,
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  };
};

/**
 * Expense category breakdown
 */
export const getExpenseBreakdown = () => {
  const expenses = getReportExpenses();

  const breakdown = {};

  expenses.forEach((expense) => {
    const category =
      expense.category ||
      expense.expenseCategory ||
      "Other";

    const amount = getAmount(expense);

    if (!breakdown[category]) {
      breakdown[category] = 0;
    }

    breakdown[category] += amount;
  });

  return Object.entries(breakdown)
    .map(([category, amount]) => ({
      category,
      amount,
    }))
    .sort((a, b) => b.amount - a.amount);
};

/**
 * Income category breakdown
 */
export const getIncomeBreakdown = () => {
  const incomes = getReportIncome();

  const breakdown = {};

  incomes.forEach((income) => {
    const category =
      income.category ||
      income.incomeCategory ||
      income.source ||
      "Other";

    const amount = getAmount(income);

    if (!breakdown[category]) {
      breakdown[category] = 0;
    }

    breakdown[category] += amount;
  });

  return Object.entries(breakdown)
    .map(([category, amount]) => ({
      category,
      amount,
    }))
    .sort((a, b) => b.amount - a.amount);
};

/**
 * Dashboard financial summary
 */
export const getFinancialSummary = () => {
  const incomes = getReportIncome();
  const expenses = getReportExpenses();

  const totalIncome = incomes.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  const totalExpense = expenses.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  return {
    totalIncome,
    totalExpense,
    availableFunds: totalIncome - totalExpense,
    incomeCount: incomes.length,
    expenseCount: expenses.length,
  };
};