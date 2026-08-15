// src/services/auditService.js

import { getExpenses } from "../data/expenses";
import { getIncome } from "../data/income";

/**
 * Get all income + expenses
 */
export const getAuditTransactions = () => {
  const income = getIncome() || [];
  const expenses = getExpenses() || [];

  const incomeTransactions = income.map((item) => ({
    id: `income-${item.id}`,
    originalId: item.id,
    type: "Income",
    title:
      item.title ||
      item.description ||
      item.source ||
      "Income",
    category: item.category || "Maintenance",
    amount: Number(item.amount || 0),
    date: item.date || item.createdAt,
    status: item.status || "Paid",
    description: item.description || "",
  }));

  const expenseTransactions = expenses.map((item) => ({
    id: `expense-${item.id}`,
    originalId: item.id,
    type: "Expense",
    title:
      item.title ||
      item.description ||
      "Expense",
    category: item.category || "Other",
    amount: Number(item.amount || 0),
    date: item.date || item.createdAt,
    status: item.status || "Paid",
    description: item.description || "",
  }));

  return [
    ...incomeTransactions,
    ...expenseTransactions,
  ].sort(
    (a, b) =>
      new Date(b.date || 0) -
      new Date(a.date || 0)
  );
};


/**
 * Calculate audit summary
 */
export const getAuditSummary = () => {
  const transactions = getAuditTransactions();

  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  const totalExpenses = transactions
    .filter((item) => item.type === "Expense")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  const balance = totalIncome - totalExpenses;

  const pendingTransactions = transactions.filter(
    (item) =>
      String(item.status).toLowerCase() ===
      "pending"
  );

  const pendingAmount = pendingTransactions.reduce(
    (total, item) => total + item.amount,
    0
  );

  return {
    totalIncome,
    totalExpenses,
    balance,
    totalTransactions: transactions.length,
    pendingTransactions: pendingTransactions.length,
    pendingAmount,
  };
};


/**
 * Monthly report
 */
export const getMonthlyReport = (
  year,
  month
) => {
  const transactions = getAuditTransactions();

  const filtered = transactions.filter((item) => {
    if (!item.date) return false;

    const date = new Date(item.date);

    return (
      date.getFullYear() === Number(year) &&
      date.getMonth() === Number(month)
    );
  });

  const income = filtered
    .filter((item) => item.type === "Income")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  const expenses = filtered
    .filter((item) => item.type === "Expense")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  return {
    year,
    month,
    transactions: filtered,
    totalIncome: income,
    totalExpenses: expenses,
    balance: income - expenses,
  };
};


/**
 * Annual report
 */
export const getAnnualReport = (year) => {
  const transactions = getAuditTransactions();

  const filtered = transactions.filter((item) => {
    if (!item.date) return false;

    return (
      new Date(item.date).getFullYear() ===
      Number(year)
    );
  });

  const totalIncome = filtered
    .filter((item) => item.type === "Income")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  const totalExpenses = filtered
    .filter((item) => item.type === "Expense")
    .reduce(
      (total, item) => total + item.amount,
      0
    );

  const monthlySummary = Array.from(
    { length: 12 },
    (_, month) => {
      const monthTransactions = filtered.filter(
        (item) => {
          return (
            new Date(item.date).getMonth() ===
            month
          );
        }
      );

      const income = monthTransactions
        .filter(
          (item) => item.type === "Income"
        )
        .reduce(
          (total, item) =>
            total + item.amount,
          0
        );

      const expenses = monthTransactions
        .filter(
          (item) => item.type === "Expense"
        )
        .reduce(
          (total, item) =>
            total + item.amount,
          0
        );

      return {
        month,
        income,
        expenses,
        balance: income - expenses,
      };
    }
  );

  return {
    year,
    transactions: filtered,
    totalIncome,
    totalExpenses,
    balance:
      totalIncome - totalExpenses,
    monthlySummary,
  };
};


/**
 * Expense category breakdown
 */
export const getExpenseBreakdown = () => {
  const transactions = getAuditTransactions();

  const expenses = transactions.filter(
    (item) => item.type === "Expense"
  );

  const categories = {};

  expenses.forEach((item) => {
    const category =
      item.category || "Other";

    if (!categories[category]) {
      categories[category] = 0;
    }

    categories[category] += item.amount;
  });

  return Object.entries(categories).map(
    ([category, amount]) => ({
      category,
      amount,
    })
  );
};


/**
 * Generate audit document data
 */
export const generateAuditDocument = (
  year
) => {
  const report = getAnnualReport(year);

  return {
    auditPeriod: `${year}`,
    generatedAt:
      new Date().toISOString(),

    preparedBy: "Admin / Treasurer",

    totalTransactions:
      report.transactions.length,

    totalIncome:
      report.totalIncome,

    totalExpenses:
      report.totalExpenses,

    closingBalance:
      report.balance,

    status: "Generated",

    monthlySummary:
      report.monthlySummary,
  };
};