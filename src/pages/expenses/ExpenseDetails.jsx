// src/pages/expenses/ExpenseDetails.jsx

import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaFileInvoice } from "react-icons/fa";
import { getExpenseById } from "../../services/expenseService";

function ExpenseDetails() {
  const { id } = useParams();

  const expense = getExpenseById(id);

  if (!expense) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
        <h2 className="text-xl font-bold text-red-700">
          Expense Not Found
        </h2>

        <Link
          to="/expenses"
          className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-3 text-white"
        >
          Back to Expenses
        </Link>
      </div>
    );
  }

  const statusClass =
    expense.status === "Paid"
      ? "bg-emerald-100 text-emerald-700"
      : expense.status === "Partial"
      ? "bg-amber-100 text-amber-700"
      : "bg-red-100 text-red-700";

  const budgetDifference =
    Number(expense.budget || 0) -
    Number(expense.amount || 0);

  return (
    <div className="space-y-6">

      <div className="flex items-center gap-3">

        <Link
          to="/expenses"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white"
        >
          <FaArrowLeft />
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Expense Details
          </h1>

          <p className="text-sm text-slate-500">
            Complete expense transaction information.
          </p>
        </div>

      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <div>
            <p className="text-xs uppercase text-slate-400">
              Expense ID
            </p>
            <p className="mt-1 font-semibold">
              {expense.id}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-slate-400">
              Vendor
            </p>
            <p className="mt-1 font-semibold">
              {expense.vendor}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-slate-400">
              Category
            </p>
            <p className="mt-1 font-semibold">
              {expense.category}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-slate-400">
              Amount
            </p>
            <p className="mt-1 text-xl font-bold text-indigo-600">
              ₹{Number(expense.amount).toLocaleString("en-IN")}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-slate-400">
              Budget
            </p>
            <p className="mt-1 font-semibold">
              ₹{Number(expense.budget).toLocaleString("en-IN")}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-slate-400">
              Budget Difference
            </p>

            <p
              className={`mt-1 font-semibold ${
                budgetDifference >= 0
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}
            >
              ₹{Math.abs(budgetDifference).toLocaleString("en-IN")}
              {budgetDifference >= 0
                ? " remaining"
                : " over budget"}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-slate-400">
              Payment Date
            </p>

            <p className="mt-1 font-semibold">
              {expense.paymentDate || "-"}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-slate-400">
              Payment Status
            </p>

            <span
              className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}
            >
              {expense.status}
            </span>
          </div>

          <div className="md:col-span-2">

            <p className="text-xs uppercase text-slate-400">
              Description
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              {expense.description || "No description available."}
            </p>

          </div>

          {expense.invoiceData && (
            <div className="md:col-span-2">

              <p className="text-xs uppercase text-slate-400">
                Invoice
              </p>

              <a
                href={expense.invoiceData}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-600"
              >
                <FaFileInvoice />
                {expense.invoiceName || "View Invoice"}
              </a>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default ExpenseDetails;