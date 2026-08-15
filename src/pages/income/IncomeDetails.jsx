// src/pages/income/IncomeDetails.jsx

import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaEdit,
  FaMoneyBillWave,
} from "react-icons/fa";

import { fetchIncomeById } from "../../services/incomeService";

function IncomeDetails() {
  const { id } = useParams();

  const income = fetchIncomeById(id);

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
        month: "long",
        year: "numeric",
      }
    );
  };

  if (!income) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Income Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            The income record you are trying to view does not exist.
          </p>

          <Link
            to="/income"
            className="mt-5 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Back to Income
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">

      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-indigo-600">
              <FaMoneyBillWave />
              Income Management
            </div>

            <h1 className="text-2xl font-bold text-slate-900">
              Income Details
            </h1>
          </div>

          <div className="flex gap-2">

            <Link
              to="/income"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              <FaArrowLeft />
              Back
            </Link>

            <Link
              to={`/income/edit/${income.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FaEdit />
              Edit
            </Link>

          </div>
        </div>

        {/* Main */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

          {/* Amount */}
          <div className="mb-7 rounded-2xl bg-indigo-50 p-6">

            <p className="text-sm font-medium text-indigo-600">
              Total Collected
            </p>

            <h2 className="mt-2 text-4xl font-bold text-indigo-900">
              {formatCurrency(
                income.totalAmount ||
                  income.amount
              )}
            </h2>

            <p className="mt-2 text-sm text-indigo-700">
              {income.category}
            </p>

          </div>

          {/* Information */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <Info
              label="Resident Name"
              value={income.residentName}
            />

            <Info
              label="Flat Number"
              value={income.flatNumber}
            />

            <Info
              label="Category"
              value={income.category}
            />

            <Info
              label="Base Amount"
              value={formatCurrency(income.amount)}
            />

            <Info
              label="Penalty"
              value={formatCurrency(income.penalty)}
            />

            <Info
              label="Late Days"
              value={`${income.lateDays || 0} days`}
            />

            <Info
              label="Due Date"
              value={formatDate(income.dueDate)}
            />

            <Info
              label="Payment Date"
              value={formatDate(income.paymentDate)}
            />

            <Info
              label="Payment Status"
              value={income.paymentStatus}
            />

            <Info
              label="Payment Method"
              value={income.paymentMethod || "-"}
            />

            <Info
              label="Reference Number"
              value={income.referenceNumber || "-"}
            />

            <Info
              label="Description"
              value={income.description || "-"}
            />

          </div>

          {/* Notes */}
          <div className="mt-7 rounded-xl bg-slate-50 p-5">

            <p className="text-sm font-semibold text-slate-500">
              Notes
            </p>

            <p className="mt-2 text-sm text-slate-700">
              {income.notes || "No notes available."}
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="border-b border-slate-100 pb-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 font-semibold text-slate-800">
        {value}
      </p>
    </div>
  );
}

export default IncomeDetails;