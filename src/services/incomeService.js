// src/services/incomeService.js

import {
  initializeIncomeData,
  getIncome,
  addIncome,
  updateIncome,
  deleteIncome,
  getIncomeById,
} from "../data/income";

// Initialize income data
export const initializeIncomeService = () => {
  return initializeIncomeData();
};

// Get all income
export const fetchIncome = () => {
  return getIncome();
};

// Get single income
export const fetchIncomeById = (id) => {
  return getIncomeById(id);
};

// Add income
export const createIncome = (data) => {
  return addIncome(data);
};

// Update income
export const editIncome = (id, data) => {
  return updateIncome(id, data);
};

// Delete income
export const removeIncome = (id) => {
  return deleteIncome(id);
};

// Calculate penalty
export const calculatePenalty = (
  amount,
  dueDate,
  paymentDate,
  penaltyPerDay = 50
) => {
  if (!dueDate || !paymentDate) {
    return 0;
  }

  const due = new Date(dueDate);
  const payment = new Date(paymentDate);

  if (payment <= due) {
    return 0;
  }

  const difference =
    payment.getTime() - due.getTime();

  const lateDays = Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );

  return lateDays * penaltyPerDay;
};

// Calculate late days
export const calculateLateDays = (
  dueDate,
  paymentDate
) => {
  if (!dueDate || !paymentDate) {
    return 0;
  }

  const due = new Date(dueDate);
  const payment = new Date(paymentDate);

  if (payment <= due) {
    return 0;
  }

  const difference =
    payment.getTime() - due.getTime();

  return Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );
};