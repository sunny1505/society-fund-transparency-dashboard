import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaDownload,
  FaFilePdf,
  FaMoneyBillWave,
  FaArrowUp,
  FaArrowDown,
  FaChartLine,
} from "react-icons/fa";

import incomeData from "../../data/income";
import expenseData from "../../data/expenses";

function MonthlyReport() {
  const currentDate = new Date();

  const [selectedMonth, setSelectedMonth] = useState(
    currentDate.getMonth()
  );

  const [selectedYear, setSelectedYear] = useState(
    currentDate.getFullYear()
  );

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getAmount = (item) => {
    return Number(
      item?.amount ||
        item?.totalAmount ||
        item?.income ||
        item?.expense ||
        0
    );
  };

  const getDate = (item) => {
    return item?.paymentDate || item?.date || item?.createdAt || "";
  };

  const monthlyIncome = useMemo(() => {
    return (Array.isArray(incomeData) ? incomeData : []).filter((item) => {
      const date = new Date(getDate(item));

      return (
        date.getMonth() === selectedMonth &&
        date.getFullYear() === selectedYear
      );
    });
  }, [selectedMonth, selectedYear]);

  const monthlyExpenses = useMemo(() => {
    return (Array.isArray(expenseData) ? expenseData : []).filter((item) => {
      const date = new Date(getDate(item));

      return (
        date.getMonth() === selectedMonth &&
        date.getFullYear() === selectedYear
      );
    });
  }, [selectedMonth, selectedYear]);

  const totalIncome = monthlyIncome.reduce(
    (total, item) => total + getAmount(item),
    0
  );

  const totalExpense = monthlyExpenses.reduce(
    (total, item) => total + getAmount(item),
    0
  );

  const balance = totalIncome - totalExpense;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-3 sm:p-5 lg:p-6">

      {/* HEADER */}
      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <Link
              to="/reports"
              className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-indigo-600 hover:text-indigo-800"
            >
              <FaArrowLeft />
              Reports
            </Link>

            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Monthly Financial Report
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Detailed income and expense summary for the selected month.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <FaFilePdf />
              Print / PDF
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <FaDownload />
              Download
            </button>
          </div>

        </div>
      </div>

      {/* FILTER */}
      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">
              Select Month
            </label>

            <div className="relative">
              <FaCalendarAlt className="absolute left-3 top-3.5 text-slate-400" />

              <select
                value={selectedMonth}
                onChange={(e) =>
                  setSelectedMonth(Number(e.target.value))
                }
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                {monthNames.map((month, index) => (
                  <option key={month} value={index}>
                    {month}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">
              Select Year
            </label>

            <select
              value={selectedYear}
              onChange={(e) =>
                setSelectedYear(Number(e.target.value))
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              {[2026, 2025, 2024, 2023].map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <FaMoneyBillWave />
            </div>
            <FaArrowUp className="text-emerald-500" />
          </div>

          <p className="text-xs font-medium text-slate-500">
            Total Income
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            {formatCurrency(totalIncome)}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <FaArrowDown />
            </div>
          </div>

          <p className="text-xs font-medium text-slate-500">
            Total Expenses
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            {formatCurrency(totalExpense)}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <FaChartLine />
            </div>
          </div>

          <p className="text-xs font-medium text-slate-500">
            Net Balance
          </p>

          <h2
            className={`mt-1 text-2xl font-bold ${
              balance >= 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {formatCurrency(balance)}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <FaCalendarAlt />
            </div>
          </div>

          <p className="text-xs font-medium text-slate-500">
            Report Period
          </p>

          <h2 className="mt-1 text-lg font-bold text-slate-900">
            {monthNames[selectedMonth]} {selectedYear}
          </h2>
        </div>

      </div>

      {/* INCOME / EXPENSE */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* INCOME TABLE */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 p-5">
            <h2 className="font-bold text-slate-900">
              Income Transactions
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {monthlyIncome.length} income records
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Resident</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Amount</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {monthlyIncome.length > 0 ? (
                  monthlyIncome.map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {item.residentName || item.resident || "Resident"}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {item.category || "Maintenance"}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {getDate(item)
                          ? new Date(getDate(item)).toLocaleDateString(
                              "en-IN"
                            )
                          : "-"}
                      </td>

                      <td className="px-5 py-4 font-semibold text-emerald-600">
                        {formatCurrency(getAmount(item))}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-5 py-10 text-center text-sm text-slate-400"
                    >
                      No income records found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>
          </div>
        </div>

        {/* EXPENSE TABLE */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 p-5">
            <h2 className="font-bold text-slate-900">
              Expense Transactions
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {monthlyExpenses.length} expense records
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Vendor</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Amount</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {monthlyExpenses.length > 0 ? (
                  monthlyExpenses.map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {item.vendor || item.vendorName || "Vendor"}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {item.category || "Maintenance"}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {getDate(item)
                          ? new Date(getDate(item)).toLocaleDateString(
                              "en-IN"
                            )
                          : "-"}
                      </td>

                      <td className="px-5 py-4 font-semibold text-red-600">
                        {formatCurrency(getAmount(item))}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-5 py-10 text-center text-sm text-slate-400"
                    >
                      No expense records found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default MonthlyReport;