import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaChartLine,
  FaFilePdf,
  FaMoneyBillWave,
} from "react-icons/fa";

import incomeData from "../../data/income";
import expenseData from "../../data/expenses";

function AnnualReport() {
  const currentYear = new Date().getFullYear();

  const [year, setYear] = useState(currentYear);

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

  const income = useMemo(() => {
    return (Array.isArray(incomeData) ? incomeData : []).filter(
      (item) => new Date(getDate(item)).getFullYear() === year
    );
  }, [year]);

  const expenses = useMemo(() => {
    return (Array.isArray(expenseData) ? expenseData : []).filter(
      (item) => new Date(getDate(item)).getFullYear() === year
    );
  }, [year]);

  const totalIncome = income.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  const totalExpense = expenses.reduce(
    (sum, item) => sum + getAmount(item),
    0
  );

  const netBalance = totalIncome - totalExpense;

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
              className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-indigo-600"
            >
              <FaArrowLeft />
              Reports
            </Link>

            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Annual Financial Report
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Complete yearly financial overview of society funds.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <FaFilePdf />
            Download / Print
          </button>

        </div>
      </div>

      {/* YEAR FILTER */}
      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

        <label className="mb-2 block text-xs font-semibold text-slate-600">
          Report Year
        </label>

        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 sm:max-w-xs"
        >
          {[currentYear, currentYear - 1, currentYear - 2].map(
            (item) => (
              <option key={item} value={item}>
                {item}
              </option>
            )
          )}
        </select>

      </div>

      {/* SUMMARY */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <FaMoneyBillWave />
          </div>

          <p className="text-xs text-slate-500">
            Annual Income
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            {formatCurrency(totalIncome)}
          </h2>

        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <FaMoneyBillWave />
          </div>

          <p className="text-xs text-slate-500">
            Annual Expenses
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            {formatCurrency(totalExpense)}
          </h2>

        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <FaChartLine />
          </div>

          <p className="text-xs text-slate-500">
            Annual Net Balance
          </p>

          <h2
            className={`mt-1 text-2xl font-bold ${
              netBalance >= 0
                ? "text-emerald-600"
                : "text-red-600"
            }`}
          >
            {formatCurrency(netBalance)}
          </h2>

        </div>

      </div>

      {/* ANNUAL TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-200 p-5">

          <h2 className="font-bold text-slate-900">
            {year} Monthly Financial Summary
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Income, expenses and net balance for each month.
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px] text-left text-sm">

            <thead className="bg-slate-50 text-xs uppercase text-slate-500">

              <tr>
                <th className="px-5 py-3">
                  Month
                </th>

                <th className="px-5 py-3">
                  Income
                </th>

                <th className="px-5 py-3">
                  Expenses
                </th>

                <th className="px-5 py-3">
                  Net Balance
                </th>

                <th className="px-5 py-3">
                  Status
                </th>
              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {monthNames.map((month, index) => {

                const monthIncome = income
                  .filter(
                    (item) =>
                      new Date(getDate(item)).getMonth() ===
                      index
                  )
                  .reduce(
                    (sum, item) => sum + getAmount(item),
                    0
                  );

                const monthExpense = expenses
                  .filter(
                    (item) =>
                      new Date(getDate(item)).getMonth() ===
                      index
                  )
                  .reduce(
                    (sum, item) => sum + getAmount(item),
                    0
                  );

                const net = monthIncome - monthExpense;

                return (
                  <tr
                    key={month}
                    className="hover:bg-slate-50"
                  >

                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {month}
                    </td>

                    <td className="px-5 py-4 font-semibold text-emerald-600">
                      {formatCurrency(monthIncome)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-red-600">
                      {formatCurrency(monthExpense)}
                    </td>

                    <td
                      className={`px-5 py-4 font-semibold ${
                        net >= 0
                          ? "text-emerald-600"
                          : "text-red-600"
                      }`}
                    >
                      {formatCurrency(net)}
                    </td>

                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          net >= 0
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {net >= 0 ? "Positive" : "Negative"}
                      </span>

                    </td>

                  </tr>
                );
              })}

            </tbody>

            <tfoot className="bg-slate-50">

              <tr>

                <td className="px-5 py-4 font-bold text-slate-900">
                  Total
                </td>

                <td className="px-5 py-4 font-bold text-emerald-600">
                  {formatCurrency(totalIncome)}
                </td>

                <td className="px-5 py-4 font-bold text-red-600">
                  {formatCurrency(totalExpense)}
                </td>

                <td className="px-5 py-4 font-bold text-indigo-600">
                  {formatCurrency(netBalance)}
                </td>

                <td />

              </tr>

            </tfoot>

          </table>

        </div>
      </div>
    </div>
  );
}

export default AnnualReport;