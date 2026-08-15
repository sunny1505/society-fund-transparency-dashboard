// src/pages/income/AddIncome.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaSave,
  FaMoneyBillWave,
} from "react-icons/fa";

import {
  createIncome,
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

function AddIncome() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    residentId: "",
    residentName: "",
    flatNumber: "",
    category: "Maintenance Fee",
    description: "",
    amount: "",
    dueDate: "",
    paymentDate: "",
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    referenceNumber: "",
    notes: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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

    setError("");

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

    createIncome({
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
              Add Income
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Record maintenance collections and other society income.
            </p>
          </div>

          <Link
            to="/income"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <FaArrowLeft />
            Back to Income
          </Link>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

            <h2 className="mb-5 text-lg font-bold text-slate-900">
              Income Information
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Resident Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Resident Name *
                </label>

                <input
                  type="text"
                  name="residentName"
                  value={formData.residentName}
                  onChange={handleChange}
                  placeholder="Enter resident name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Flat Number */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Flat Number *
                </label>

                <input
                  type="text"
                  name="flatNumber"
                  value={formData.flatNumber}
                  onChange={handleChange}
                  placeholder="A-101"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Income Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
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

              {/* Amount */}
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
                  placeholder="3000"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Due Date */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Due Date
                </label>

                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Payment Date */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Payment Date
                </label>

                <input
                  type="date"
                  name="paymentDate"
                  value={formData.paymentDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Payment Status
                </label>

                <select
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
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

              {/* Payment Method */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Payment Method
                </label>

                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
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

              {/* Reference */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Reference / Receipt Number
                </label>

                <input
                  type="text"
                  name="referenceNumber"
                  value={formData.referenceNumber}
                  onChange={handleChange}
                  placeholder="Receipt / UPI reference"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>

                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Monthly maintenance fee"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              {/* Notes */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Additional notes..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Calculation */}
            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Late Days
                </p>

                <p className="mt-1 text-xl font-bold text-slate-900">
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

            {/* Submit */}
            <div className="mt-7 flex justify-end gap-3">
              <Link
                to="/income"
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <FaSave />
                Save Income
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIncome;