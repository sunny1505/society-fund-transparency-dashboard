// src/components/expense/ExpenseForm.jsx

import { useEffect, useState } from "react";
import { FaSave, FaTimes, FaFileInvoice } from "react-icons/fa";

const categories = [
  "Maintenance",
  "Security",
  "Cleaning",
  "Utilities",
  "Repairs",
];

const statuses = [
  "Paid",
  "Pending",
  "Partial",
];

const initialForm = {
  vendor: "",
  category: "Maintenance",
  amount: "",
  budget: "",
  paymentDate: "",
  status: "Pending",
  invoiceName: "",
  invoiceData: "",
  description: "",
};

function ExpenseForm({
  initialData = null,
  onSubmit,
  onCancel,
  submitText = "Save Expense",
}) {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        vendor: initialData.vendor || "",
        category: initialData.category || "Maintenance",
        amount: initialData.amount || "",
        budget: initialData.budget || "",
        paymentDate: initialData.paymentDate || "",
        status: initialData.status || "Pending",
        invoiceName: initialData.invoiceName || "",
        invoiceData: initialData.invoiceData || "",
        description: initialData.description || "",
      });
    } else {
      setFormData(initialForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInvoice = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError("Invoice file must be less than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        invoiceName: file.name,
        invoiceData: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (!formData.vendor.trim()) {
      setError("Vendor name is required.");
      return;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Please enter a valid expense amount.");
      return;
    }

    if (!formData.budget || Number(formData.budget) < 0) {
      setError("Please enter a valid budget.");
      return;
    }

    if (!formData.paymentDate) {
      setError("Payment date is required.");
      return;
    }

    onSubmit({
      ...formData,
      amount: Number(formData.amount),
      budget: Number(formData.budget),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Vendor */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Vendor Name *
          </label>

          <input
            type="text"
            name="vendor"
            value={formData.vendor}
            onChange={handleChange}
            placeholder="Enter vendor name"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Category */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Expense Category *
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Actual Amount *
          </label>

          <input
            type="number"
            min="0"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Enter actual amount"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Budget */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Budget *
          </label>

          <input
            type="number"
            min="0"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            placeholder="Enter budget"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Date */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Payment Date *
          </label>

          <input
            type="date"
            name="paymentDate"
            value={formData.paymentDate}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Payment Status *
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            {statuses.map((status) => (
              <option
                key={status}
                value={status}
              >
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Invoice */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Invoice Document
          </label>

          <div className="rounded-xl border-2 border-dashed border-slate-200 p-5">
            <div className="flex flex-wrap items-center gap-4">

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-600 hover:bg-indigo-100">
                <FaFileInvoice />

                Upload Invoice

                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleInvoice}
                  className="hidden"
                />
              </label>

              {formData.invoiceName && (
                <span className="text-sm text-slate-600">
                  {formData.invoiceName}
                </span>
              )}

            </div>

            <p className="mt-2 text-xs text-slate-400">
              PDF, JPG, JPEG or PNG. Maximum 2MB.
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Description
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Enter expense description..."
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <FaTimes />
          Cancel
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <FaSave />
          {submitText}
        </button>

      </div>
    </form>
  );
}

export default ExpenseForm;