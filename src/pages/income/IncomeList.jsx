// src/pages/income/IncomeList.jsx

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaPlus,
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaMoneyBillWave,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  fetchIncome,
  removeIncome,
} from "../../services/incomeService";

const categories = [
  "All Categories",
  "Maintenance Fee",
  "Parking Fee",
  "Club House",
  "Rent",
  "Penalty / Fine",
  "Other Income",
];

function IncomeList() {
  const [incomeList, setIncomeList] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState("All Categories");
  const [status, setStatus] =
    useState("All Status");

  const loadIncome = () => {
    setIncomeList(fetchIncome());
  };

  useEffect(() => {
    loadIncome();
  }, []);

  const filteredIncome = useMemo(() => {
    return incomeList.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.residentName
          ?.toLowerCase()
          .includes(searchText) ||
        item.flatNumber
          ?.toLowerCase()
          .includes(searchText) ||
        item.category
          ?.toLowerCase()
          .includes(searchText) ||
        item.referenceNumber
          ?.toLowerCase()
          .includes(searchText);

      const matchesCategory =
        category === "All Categories" ||
        item.category === category;

      const matchesStatus =
        status === "All Status" ||
        item.paymentStatus === status;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [
    incomeList,
    search,
    category,
    status,
  ]);

  // Dynamic total income
  const totalIncome = useMemo(() => {
    return incomeList.reduce(
      (total, item) =>
        total + Number(item.totalAmount || item.amount || 0),
      0
    );
  }, [incomeList]);

  // Current month income
  const monthlyIncome = useMemo(() => {
    const now = new Date();

    return incomeList.reduce((total, item) => {
      if (!item.paymentDate) {
        return total;
      }

      const date = new Date(item.paymentDate);

      if (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      ) {
        return (
          total +
          Number(
            item.totalAmount ||
              item.amount ||
              0
          )
        );
      }

      return total;
    }, 0);
  }, [incomeList]);

  // Current year income
  const yearlyIncome = useMemo(() => {
    const now = new Date();

    return incomeList.reduce((total, item) => {
      if (!item.paymentDate) {
        return total;
      }

      const date = new Date(item.paymentDate);

      if (
        date.getFullYear() === now.getFullYear()
      ) {
        return (
          total +
          Number(
            item.totalAmount ||
              item.amount ||
              0
          )
        );
      }

      return total;
    }, 0);
  }, [incomeList]);

  // Total penalties
  const totalPenalty = useMemo(() => {
    return incomeList.reduce(
      (total, item) =>
        total + Number(item.penalty || 0),
      0
    );
  }, [incomeList]);

  // Paid
  const paidCount = incomeList.filter(
    (item) => item.paymentStatus === "Paid"
  ).length;

  // Pending
  const pendingCount = incomeList.filter(
    (item) =>
      item.paymentStatus === "Pending" ||
      item.paymentStatus === "Overdue"
  ).length;

  // Late payments
  const latePaymentCount = incomeList.filter(
    (item) => Number(item.lateDays || 0) > 0
  ).length;

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this income record?"
    );

    if (!confirmDelete) {
      return;
    }

    removeIncome(id);

    loadIncome();
  };

  const formatCurrency = (amount) => {
    return `₹${Number(
      amount || 0
    ).toLocaleString("en-IN")}`;
  };

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
              <FaMoneyBillWave />
              Society Finance
            </div>

            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Income Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage maintenance collections, penalties and other income.
            </p>
          </div>

          <Link
            to="/income/add"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <FaPlus />
            Add Income
          </Link>

        </div>

        {/* Summary Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

          {/* Total */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <FaMoneyBillWave />
              </div>

              <span className="text-xs font-medium text-slate-400">
                Total
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Total Income
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {formatCurrency(totalIncome)}
            </h2>
          </div>

          {/* Monthly */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <FaCalendarAlt />
              </div>

              <span className="text-xs text-slate-400">
                Current Month
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Monthly Income
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {formatCurrency(monthlyIncome)}
            </h2>
          </div>

          {/* Yearly */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                <FaCalendarAlt />
              </div>

              <span className="text-xs text-slate-400">
                Current Year
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Yearly Income
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {formatCurrency(yearlyIncome)}
            </h2>
          </div>

          {/* Penalty */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <FaExclamationTriangle />
              </div>

              <span className="text-xs text-slate-400">
                Late Fees
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Penalty Collected
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {formatCurrency(totalPenalty)}
            </h2>
          </div>

          {/* Pending */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <FaClock />
              </div>

              <span className="text-xs text-slate-400">
                {latePaymentCount} Late
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Pending Payments
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {pendingCount}
            </h2>
          </div>

        </div>

        {/* Status mini summary */}
        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-3">

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-emerald-600" />

              <div>
                <p className="text-xs text-emerald-700">
                  Paid Records
                </p>

                <p className="text-xl font-bold text-emerald-800">
                  {paidCount}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center gap-3">
              <FaClock className="text-amber-600" />

              <div>
                <p className="text-xs text-amber-700">
                  Pending Records
                </p>

                <p className="text-xl font-bold text-amber-800">
                  {pendingCount}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50 p-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <FaExclamationTriangle className="text-red-600" />

              <div>
                <p className="text-xs text-red-700">
                  Late Payments
                </p>

                <p className="text-xl font-bold text-red-800">
                  {latePaymentCount}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Search & Filters */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {/* Search */}
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search resident, flat, category..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-indigo-500"
              />
            </div>

            {/* Category */}
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
            >
              {categories.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>

            {/* Status */}
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
            >
              <option value="All Status">
                All Status
              </option>

              <option value="Paid">
                Paid
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Partial">
                Partial
              </option>

              <option value="Overdue">
                Overdue
              </option>
            </select>

          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="overflow-x-auto">

            <table className="min-w-[1100px] w-full">

              <thead className="border-b border-slate-200 bg-slate-50">

                <tr>
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Resident
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Category
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Amount
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Penalty
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Payment Date
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wide text-slate-500">
                    Actions
                  </th>
                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredIncome.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-16 text-center"
                    >
                      <div className="mx-auto max-w-sm">
                        <FaMoneyBillWave className="mx-auto text-4xl text-slate-300" />

                        <h3 className="mt-4 text-lg font-bold text-slate-700">
                          No income records found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Try changing your search or filters.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredIncome.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50"
                    >

                      {/* Resident */}
                      <td className="px-5 py-4">

                        <div className="font-semibold text-slate-900">
                          {item.residentName}
                        </div>

                        <div className="mt-1 text-xs text-slate-500">
                          Flat {item.flatNumber}
                        </div>

                      </td>

                      {/* Category */}
                      <td className="px-5 py-4">

                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                          {item.category}
                        </span>

                      </td>

                      {/* Amount */}
                      <td className="px-5 py-4">

                        <div className="font-bold text-slate-900">
                          {formatCurrency(
                            item.totalAmount ||
                              item.amount
                          )}
                        </div>

                        {item.amount !==
                          item.totalAmount &&
                          item.penalty > 0 && (
                            <div className="mt-1 text-xs text-slate-400">
                              Base:{" "}
                              {formatCurrency(
                                item.amount
                              )}
                            </div>
                          )}

                      </td>

                      {/* Penalty */}
                      <td className="px-5 py-4">

                        {Number(item.penalty || 0) >
                        0 ? (
                          <div>
                            <span className="font-semibold text-amber-700">
                              {formatCurrency(
                                item.penalty
                              )}
                            </span>

                            <div className="text-xs text-slate-400">
                              {item.lateDays || 0} days late
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-slate-400">
                            -
                          </span>
                        )}

                      </td>

                      {/* Date */}
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(
                          item.paymentDate
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            item.paymentStatus ===
                            "Paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : item.paymentStatus ===
                                "Pending"
                              ? "bg-amber-50 text-amber-700"
                              : item.paymentStatus ===
                                "Overdue"
                              ? "bg-red-50 text-red-700"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {item.paymentStatus}
                        </span>

                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">

                        <div className="flex justify-end gap-2">

                          <Link
                            to={`/income/${item.id}`}
                            title="View"
                            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                          >
                            <FaEye />
                          </Link>

                          <Link
                            to={`/income/edit/${item.id}`}
                            title="Edit"
                            className="rounded-lg border border-blue-200 p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <FaEdit />
                          </Link>

                          <button
                            type="button"
                            title="Delete"
                            onClick={() =>
                              handleDelete(
                                item.id
                              )
                            }
                            className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                          >
                            <FaTrash />
                          </button>

                        </div>

                      </td>

                    </tr>
                  ))
                )}

              </tbody>

            </table>

          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">

            <div className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

              <span>
                Showing{" "}
                <strong className="text-slate-700">
                  {filteredIncome.length}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-700">
                  {incomeList.length}
                </strong>{" "}
                records
              </span>

              <span>
                Total:{" "}
                <strong className="text-slate-900">
                  {formatCurrency(totalIncome)}
                </strong>
              </span>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default IncomeList;