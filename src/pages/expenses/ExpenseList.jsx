import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaPlus,
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaChartLine,
  FaClock,
  FaFilter,
} from "react-icons/fa";

import {
  initializeExpenseData,
  fetchExpenses,
  deleteExpense,
} from "../../services/expenseService";

function ExpenseList() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Status");
  const [loading, setLoading] = useState(true);

  /*
  |--------------------------------------------------------------------------
  | Load Expenses
  |--------------------------------------------------------------------------
  */

  const loadExpenses = () => {
    try {
      initializeExpenseData();

      const data = fetchExpenses();

      setExpenses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load expenses:", error);
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Delete Expense
  |--------------------------------------------------------------------------
  */

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      deleteExpense(id);

      loadExpenses();
    } catch (error) {
      console.error("Failed to delete expense:", error);
      alert("Unable to delete expense.");
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Format Currency
  |--------------------------------------------------------------------------
  */

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount || 0));
  };

  /*
  |--------------------------------------------------------------------------
  | Format Date
  |--------------------------------------------------------------------------
  */

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /*
  |--------------------------------------------------------------------------
  | Categories
  |--------------------------------------------------------------------------
  */

  const categories = useMemo(() => {
    const values = expenses
      .map((expense) => expense.category)
      .filter(Boolean);

    return ["All Categories", ...new Set(values)];
  }, [expenses]);

  /*
  |--------------------------------------------------------------------------
  | Filter Expenses
  |--------------------------------------------------------------------------
  */

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        String(expense.vendor || "")
          .toLowerCase()
          .includes(searchText) ||
        String(expense.category || "")
          .toLowerCase()
          .includes(searchText) ||
        String(expense.description || "")
          .toLowerCase()
          .includes(searchText);

      const matchesCategory =
        category === "All Categories" ||
        expense.category === category;

      const matchesStatus =
        status === "All Status" ||
        String(expense.status || "").toLowerCase() ===
          status.toLowerCase();

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [expenses, search, category, status]);

  /*
  |--------------------------------------------------------------------------
  | Summary Calculations
  |--------------------------------------------------------------------------
  */

  const totalExpense = useMemo(() => {
    return expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );
  }, [expenses]);

  const currentMonthExpense = useMemo(() => {
    const now = new Date();

    return expenses
      .filter((expense) => {
        if (!expense.date) return false;

        const date = new Date(expense.date);

        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      })
      .reduce(
        (total, expense) =>
          total + Number(expense.amount || 0),
        0
      );
  }, [expenses]);

  const currentYearExpense = useMemo(() => {
    const currentYear = new Date().getFullYear();

    return expenses
      .filter((expense) => {
        if (!expense.date) return false;

        return (
          new Date(expense.date).getFullYear() ===
          currentYear
        );
      })
      .reduce(
        (total, expense) =>
          total + Number(expense.amount || 0),
        0
      );
  }, [expenses]);

  const pendingAmount = useMemo(() => {
    return expenses
      .filter(
        (expense) =>
          String(expense.status || "").toLowerCase() ===
          "pending"
      )
      .reduce(
        (total, expense) =>
          total + Number(expense.amount || 0),
        0
      );
  }, [expenses]);

  const paidAmount = useMemo(() => {
    return expenses
      .filter(
        (expense) =>
          String(expense.status || "").toLowerCase() ===
          "paid"
      )
      .reduce(
        (total, expense) =>
          total + Number(expense.amount || 0),
        0
      );
  }, [expenses]);

  /*
  |--------------------------------------------------------------------------
  | Loading
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-sm text-gray-500">
            Loading expenses...
          </p>
        </div>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | UI
  |--------------------------------------------------------------------------
  */

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">

      {/* =========================================================
          HEADER
      ========================================================== */}

      <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <div className="flex items-center gap-2 text-xs text-indigo-600 font-medium mb-1">
              <FaMoneyBillWave />
              Society Finance
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Expense Management
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Manage vendor payments, categories, invoices
              and society expenses.
            </p>
          </div>

          <Link
            to="/expenses/add"
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-sm transition"
          >
            <FaPlus />
            Add Expense
          </Link>

        </div>

      </div>

      {/* =========================================================
          SUMMARY CARDS
      ========================================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

        {/* Total */}

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs text-slate-500">
                Total Expenses
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mt-2">
                {formatCurrency(totalExpense)}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                All recorded expenses
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FaMoneyBillWave />
            </div>

          </div>

        </div>

        {/* Monthly */}

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs text-slate-500">
                Current Month
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mt-2">
                {formatCurrency(currentMonthExpense)}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                Monthly spending
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <FaCalendarAlt />
            </div>

          </div>

        </div>

        {/* Yearly */}

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs text-slate-500">
                Current Year
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mt-2">
                {formatCurrency(currentYearExpense)}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                Yearly spending
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <FaChartLine />
            </div>

          </div>

        </div>

        {/* Pending */}

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs text-slate-500">
                Pending Payments
              </p>

              <h2 className="text-2xl font-bold text-red-600 mt-2">
                {formatCurrency(pendingAmount)}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                Vendor payments pending
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <FaClock />
            </div>

          </div>

        </div>

      </div>

      {/* =========================================================
          PAID / PENDING SUMMARY
      ========================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-emerald-700">
                Paid Expenses
              </p>

              <p className="text-xl font-bold text-emerald-800 mt-1">
                {formatCurrency(paidAmount)}
              </p>
            </div>

            <div className="text-emerald-600 text-xl">
              ✓
            </div>

          </div>

        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-4">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-red-700">
                Pending Expenses
              </p>

              <p className="text-xl font-bold text-red-800 mt-1">
                {formatCurrency(pendingAmount)}
              </p>
            </div>

            <div className="text-red-600 text-xl">
              <FaClock />
            </div>

          </div>

        </div>

      </div>

      {/* =========================================================
          FILTERS
      ========================================================== */}

      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 shadow-sm">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

          {/* Search */}

          <div className="relative">

            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search vendor, category..."
              className="w-full h-11 pl-10 pr-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 text-sm"
            />

          </div>

          {/* Category */}

          <div className="relative">

            <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-11 pl-10 pr-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 text-sm bg-white"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

          </div>

          {/* Status */}

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full h-11 px-4 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 text-sm bg-white"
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
          </select>

        </div>

      </div>

      {/* =========================================================
          TABLE
      ========================================================== */}

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="px-5 py-4 border-b border-slate-200">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Expense List
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                View and manage all society expenses.
              </p>
            </div>

            <div className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredExpenses.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">
                {expenses.length}
              </span>{" "}
              records
            </div>

          </div>

        </div>

        {/* =======================================================
            EMPTY STATE
        ======================================================== */}

        {filteredExpenses.length === 0 ? (

          <div className="py-16 text-center">

            <div className="w-14 h-14 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xl">
              <FaMoneyBillWave />
            </div>

            <h3 className="text-base font-semibold text-slate-800 mt-4">
              No expenses found
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Try changing your search or filters.
            </p>

            <Link
              to="/expenses/add"
              className="inline-flex items-center gap-2 mt-5 bg-indigo-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
            >
              <FaPlus />
              Add Expense
            </Link>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px]">

              <thead className="bg-slate-50 border-b border-slate-200">

                <tr>

                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Vendor
                  </th>

                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Category
                  </th>

                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Amount
                  </th>

                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Date
                  </th>

                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Payment
                  </th>

                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Status
                  </th>

                  <th className="text-right px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredExpenses.map((expense) => (

                  <tr
                    key={expense.id}
                    className="hover:bg-slate-50 transition"
                  >

                    {/* Vendor */}

                    <td className="px-5 py-4">

                      <div className="font-semibold text-sm text-slate-800">
                        {expense.vendor || "Unknown Vendor"}
                      </div>

                      {expense.description && (
                        <div className="text-xs text-slate-400 mt-1 max-w-[220px] truncate">
                          {expense.description}
                        </div>
                      )}

                    </td>

                    {/* Category */}

                    <td className="px-5 py-4">

                      <span className="inline-flex px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-medium">
                        {expense.category || "Other"}
                      </span>

                    </td>

                    {/* Amount */}

                    <td className="px-5 py-4">

                      <span className="font-bold text-sm text-slate-900">
                        {formatCurrency(expense.amount)}
                      </span>

                    </td>

                    {/* Date */}

                    <td className="px-5 py-4">

                      <span className="text-sm text-slate-600">
                        {formatDate(expense.date)}
                      </span>

                    </td>

                    {/* Payment */}

                    <td className="px-5 py-4">

                      <span className="text-sm text-slate-600">
                        {expense.paymentMethod || "-"}
                      </span>

                    </td>

                    {/* Status */}

                    <td className="px-5 py-4">

                      {String(expense.status || "").toLowerCase() ===
                      "paid" ? (

                        <span className="inline-flex px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold">
                          Paid
                        </span>

                      ) : (

                        <span className="inline-flex px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-semibold">
                          Pending
                        </span>

                      )}

                    </td>

                    {/* Actions */}

                    <td className="px-5 py-4">

                      <div className="flex items-center justify-end gap-2">

                        {/* View */}

                        <button
                          type="button"
                          title="View Expense"
                          onClick={() =>
                            navigate(`/expenses/${expense.id}`)
                          }
                          className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center transition"
                        >
                          <FaEye size={13} />
                        </button>

                        {/* Edit */}

                        <button
                          type="button"
                          title="Edit Expense"
                          onClick={() =>
                            navigate(`/expenses/edit/${expense.id}`)
                          }
                          className="w-9 h-9 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 flex items-center justify-center transition"
                        >
                          <FaEdit size={13} />
                        </button>

                        {/* Delete */}

                        <button
                          type="button"
                          title="Delete Expense"
                          onClick={() =>
                            handleDelete(expense.id)
                          }
                          className="w-9 h-9 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center transition"
                        >
                          <FaTrash size={13} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        {/* =======================================================
            FOOTER
        ======================================================== */}

        {filteredExpenses.length > 0 && (

          <div className="px-5 py-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

            <p className="text-xs text-slate-500">
              Showing {filteredExpenses.length} of{" "}
              {expenses.length} expenses
            </p>

            <p className="text-sm font-semibold text-slate-800">
              Total:{" "}
              {formatCurrency(
                filteredExpenses.reduce(
                  (total, expense) =>
                    total + Number(expense.amount || 0),
                  0
                )
              )}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default ExpenseList;