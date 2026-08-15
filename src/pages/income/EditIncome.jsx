// src/pages/income/EditIncome.jsx

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaSave,
  FaMoneyBillWave,
} from "react-icons/fa";

import {
  fetchIncomeById,
  editIncome,
  calculatePenalty,
  calculateLateDays,
} from "../../services/incomeService";

const categories = [
  "Maintenance Fee",
  "Parking Fee",
  "Club House",
  "Rent",
  "Penalty / Fine",
  "Other Income",
];

const paymentMethods = [
  "Cash",
  "UPI",
  "Bank Transfer",
  "Cheque",
  "Online",
];

const paymentStatuses = [
  "Paid",
  "Pending",
  "Partial",
  "Overdue",
];

function EditIncome() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const income = fetchIncomeById(id);

    if (!income) {
      setError("Income record not found.");
      setLoading(false);
      return;
    }

    setFormData({
      residentId: income.residentId || "",
      residentName: income.residentName || "",
      flatNumber: income.flatNumber || "",
      category: income.category || "Maintenance Fee",
      description: income.description || "",
      amount: income.amount || "",
      dueDate: income.dueDate || "",
      paymentDate: income.paymentDate || "",
      paymentStatus: income.paymentStatus || "Paid",
      paymentMethod: income.paymentMethod || "UPI",
      referenceNumber: income.referenceNumber || "",
      notes: income.notes || "",
    });

    setLoading(false);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-xl bg-white px-6 py-4 shadow">
          Loading income...
        </div>
      </div>
    );
  }

  if (error || !formData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-red-600">
            Income Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error}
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

  const penalty =
    formData.paymentStatus === "Paid"
      ? calculatePenalty(
          Number(formData.amount) || 0,
          formData.dueDate,
          formData.paymentDate
        )
      : 0;

  const lateDays = calculateLateDays(
    formData.dueDate,
    formData.paymentDate
  );

  const totalAmount =
    (Number(formData.amount) || 0) + penalty;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.residentName.trim()) {
      setError("Resident name is required.");
      return;
    }

    if (!formData.flatNumber.trim()) {
      setError("Flat number is required.");
      return;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    editIncome(id, {
      ...formData,
      amount: Number(formData.amount),
      penalty,
      lateDays,
      totalAmount,
    });

    navigate("/income");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <FaMoneyBillWave />
              Income Management
            </div>

            <h1 className="text-2xl font-bold text-slate-900">
              Edit Income
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Update income collection details.
            </p>
          </div>

          <Link
            to="/income"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700"
          >
            <FaArrowLeft />
            Back to Income
          </Link>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Resident Name *
                </label>

                <input
                  type="text"
                  name="residentName"
                  value={formData.residentName}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Flat Number *
                </label>

                <input
                  type="text"
                  name="flatNumber"
                  value={formData.flatNumber}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Income Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
                >
                  {categories.map((category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Amount *
                </label>

                <input
                  type="number"
                  name="amount"
                  min="0"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Due Date
                </label>

                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Payment Date
                </label>

                <input
                  type="date"
                  name="paymentDate"
                  value={formData.paymentDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Payment Status
                </label>

                <select
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
                >
                  {paymentStatuses.map((status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Payment Method
                </label>

                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3"
                >
                  {paymentMethods.map((method) => (
                    <option
                      key={method}
                      value={method}
                    >
                      {method}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Reference Number
                </label>

                <input
                  type="text"
                  name="referenceNumber"
                  value={formData.referenceNumber}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>

                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Notes
                </label>

                <textarea
                  name="notes"
                  rows="4"
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3"
                />
              </div>

            </div>

            {/* Summary */}
            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Late Days
                </p>

                <p className="mt-1 text-xl font-bold">
                  {lateDays}
                </p>
              </div>

              <div className="rounded-xl bg-amber-50 p-4">
                <p className="text-sm text-amber-700">
                  Penalty
                </p>

                <p className="mt-1 text-xl font-bold text-amber-800">
                  ₹{penalty.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="text-sm text-indigo-700">
                  Total Amount
                </p>

                <p className="mt-1 text-xl font-bold text-indigo-800">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </p>
              </div>

            </div>

            <div className="mt-7 flex justify-end gap-3">

              <Link
                to="/income"
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <FaSave />
                Update Income
              </button>

            </div>

          </div>

        </form>
      </div>
    </div>
  );
}

export default EditIncome;