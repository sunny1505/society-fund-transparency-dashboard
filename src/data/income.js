// src/data/income.js

const STORAGE_KEY = "society_income_data";

// Initial demo data
const initialIncome = [
  {
    id: "INC-1001",
    residentId: "RES-001",
    residentName: "Rahul Sharma",
    flatNumber: "A-101",
    category: "Maintenance Fee",
    description: "Monthly maintenance fee",
    amount: 3000,
    penalty: 0,
    totalAmount: 3000,
    dueDate: "2026-08-10",
    paymentDate: "2026-08-08",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    referenceNumber: "UPI123456",
    notes: "Payment received on time",
    createdAt: "2026-08-08T10:00:00.000Z",
  },
  {
    id: "INC-1002",
    residentId: "RES-002",
    residentName: "Amit Kumar",
    flatNumber: "A-102",
    category: "Maintenance Fee",
    description: "Monthly maintenance fee",
    amount: 3000,
    penalty: 200,
    totalAmount: 3200,
    dueDate: "2026-08-05",
    paymentDate: "2026-08-15",
    paymentStatus: "Paid",
    paymentMethod: "Cash",
    referenceNumber: "CASH1002",
    notes: "Late payment with penalty",
    createdAt: "2026-08-15T10:00:00.000Z",
  },
  {
    id: "INC-1003",
    residentId: "RES-003",
    residentName: "Neha Verma",
    flatNumber: "B-201",
    category: "Parking Fee",
    description: "Annual parking fee",
    amount: 5000,
    penalty: 0,
    totalAmount: 5000,
    dueDate: "2026-08-20",
    paymentDate: "",
    paymentStatus: "Pending",
    paymentMethod: "",
    referenceNumber: "",
    notes: "Payment pending",
    createdAt: "2026-08-01T10:00:00.000Z",
  },
  {
    id: "INC-1004",
    residentId: "RES-004",
    residentName: "Priya Singh",
    flatNumber: "B-202",
    category: "Penalty / Fine",
    description: "Late payment penalty",
    amount: 500,
    penalty: 0,
    totalAmount: 500,
    dueDate: "2026-08-01",
    paymentDate: "2026-08-10",
    paymentStatus: "Paid",
    paymentMethod: "Bank Transfer",
    referenceNumber: "BANK1004",
    notes: "",
    createdAt: "2026-08-10T10:00:00.000Z",
  },
];

export const getIncome = () => {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialIncome));
      return initialIncome;
    }

    return JSON.parse(storedData);
  } catch (error) {
    console.error("Error loading income:", error);
    return [];
  }
};

export const saveIncome = (incomeList) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incomeList));
    return incomeList;
  } catch (error) {
    console.error("Error saving income:", error);
    return [];
  }
};

export const addIncome = (incomeData) => {
  const currentIncome = getIncome();

  const newIncome = {
    ...incomeData,
    id: `INC-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  const updatedIncome = [newIncome, ...currentIncome];

  saveIncome(updatedIncome);

  return newIncome;
};

export const updateIncome = (id, updatedData) => {
  const currentIncome = getIncome();

  const updatedIncome = currentIncome.map((item) =>
    String(item.id) === String(id)
      ? {
          ...item,
          ...updatedData,
          id: item.id,
        }
      : item
  );

  saveIncome(updatedIncome);

  return updatedIncome.find(
    (item) => String(item.id) === String(id)
  );
};

export const deleteIncome = (id) => {
  const currentIncome = getIncome();

  const updatedIncome = currentIncome.filter(
    (item) => String(item.id) !== String(id)
  );

  saveIncome(updatedIncome);

  return updatedIncome;
};

export const getIncomeById = (id) => {
  const currentIncome = getIncome();

  return (
    currentIncome.find(
      (item) => String(item.id) === String(id)
    ) || null
  );
};

export const initializeIncomeData = () => {
  const existing = localStorage.getItem(STORAGE_KEY);

  if (!existing) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialIncome)
    );
  }

  return getIncome();
};

// Default export is intentionally provided
// so both import styles work:
//
// import income from "../../data/income";
// import { getIncome } from "../../data/income";

const income = {
  getIncome,
  saveIncome,
  addIncome,
  updateIncome,
  deleteIncome,
  getIncomeById,
  initializeIncomeData,
};

export default income;