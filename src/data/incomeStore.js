const STORAGE_KEY = "society_income_records";

const defaultIncome = [
  {
    id: 1,
    date: "2026-08-01",
    source: "Maintenance",
    category: "Maintenance",
    description: "Monthly maintenance collection",
    amount: 25000,
    paymentMode: "UPI",
    reference: "UPI20260801001",
    status: "Received",
    notes: "August maintenance collection",
    createdAt: "2026-08-01T10:00:00.000Z",
  },
  {
    id: 2,
    date: "2026-08-03",
    source: "Parking",
    category: "Parking",
    description: "Parking charges",
    amount: 5000,
    paymentMode: "Bank Transfer",
    reference: "BANK20260803001",
    status: "Received",
    notes: "",
    createdAt: "2026-08-03T10:00:00.000Z",
  },
  {
    id: 3,
    date: "2026-08-05",
    source: "Club House",
    category: "Facility",
    description: "Club house booking charges",
    amount: 3500,
    paymentMode: "Cash",
    reference: "",
    status: "Received",
    notes: "Weekend booking",
    createdAt: "2026-08-05T10:00:00.000Z",
  },
];

const getIncome = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaultIncome)
      );

      return defaultIncome;
    }

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : defaultIncome;
  } catch (error) {
    console.error("Unable to load income data:", error);
    return defaultIncome;
  }
};

const saveIncome = (income) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(income));
};

export const getAllIncome = () => {
  return getIncome();
};

export const getIncomeById = (id) => {
  const income = getIncome();

  return income.find(
    (item) => String(item.id) === String(id)
  );
};

export const addIncome = (data) => {
  const income = getIncome();

  const newIncome = {
    ...data,
    id: Date.now(),
    amount: Number(data.amount) || 0,
    createdAt: new Date().toISOString(),
  };

  const updatedIncome = [newIncome, ...income];

  saveIncome(updatedIncome);

  return newIncome;
};

export const updateIncome = (id, data) => {
  const income = getIncome();

  const updatedIncome = income.map((item) => {
    if (String(item.id) !== String(id)) {
      return item;
    }

    return {
      ...item,
      ...data,
      id: item.id,
      amount: Number(data.amount) || 0,
      updatedAt: new Date().toISOString(),
    };
  });

  saveIncome(updatedIncome);

  return updatedIncome.find(
    (item) => String(item.id) === String(id)
  );
};

export const deleteIncome = (id) => {
  const income = getIncome();

  const updatedIncome = income.filter(
    (item) => String(item.id) !== String(id)
  );

  saveIncome(updatedIncome);

  return updatedIncome;
};

export const getIncomeStats = () => {
  const income = getIncome();

  const totalIncome = income.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const receivedIncome = income
    .filter((item) => item.status === "Received")
    .reduce(
      (total, item) => total + Number(item.amount || 0),
      0
    );

  const pendingIncome = income
    .filter((item) => item.status === "Pending")
    .reduce(
      (total, item) => total + Number(item.amount || 0),
      0
    );

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const thisMonthIncome = income
    .filter((item) => {
      const date = new Date(item.date);

      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce(
      (total, item) => total + Number(item.amount || 0),
      0
    );

  return {
    totalIncome,
    receivedIncome,
    pendingIncome,
    thisMonthIncome,
    totalRecords: income.length,
  };
};