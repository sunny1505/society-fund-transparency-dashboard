import { useEffect, useState } from "react";
import {
  incomeCategories,
  paymentModes,
  incomeStatuses,
} from "../../data/income";

const emptyForm = {
  date: new Date().toISOString().split("T")[0],
  source: "",
  category: "",
  description: "",
  amount: "",
  paymentMode: "",
  reference: "",
  status: "Received",
  notes: "",
};

function IncomeForm({
  initialData = null,
  onSubmit,
  submitText = "Save Income",
  loading = false,
}) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        date: initialData.date || "",
        source: initialData.source || "",
        category: initialData.category || "",
        description: initialData.description || "",
        amount: initialData.amount ?? "",
        paymentMode: initialData.paymentMode || "",
        reference: initialData.reference || "",
        status: initialData.status || "Received",
        notes: initialData.notes || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.source.trim()) {
      newErrors.source = "Income source is required";
    }

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    if (!formData.amount) {
      newErrors.amount = "Amount is required";
    } else if (Number(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.paymentMode) {
      newErrors.paymentMode = "Payment mode is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit({
      ...formData,
      amount: Number(formData.amount),
    });
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-800">
            Income Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Enter complete details of the society income.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Date */}
          <div>
            <label className={labelClass}>
              Income Date <span className="text-red-500">*</span>
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={inputClass}
            />

            {errors.date && (
              <p className="mt-1 text-xs text-red-500">
                {errors.date}
              </p>
            )}
          </div>

          {/* Source */}
          <div>
            <label className={labelClass}>
              Income Source <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="source"
              value={formData.source}
              onChange={handleChange}
              placeholder="e.g. Monthly Maintenance"
              className={inputClass}
            />

            {errors.source && (
              <p className="mt-1 text-xs text-red-500">
                {errors.source}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className={labelClass}>
              Category <span className="text-red-500">*</span>
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select category</option>

              {incomeCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {errors.category && (
              <p className="mt-1 text-xs text-red-500">
                {errors.category}
              </p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className={labelClass}>
              Amount <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                ₹
              </span>

              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className={`${inputClass} pl-9`}
              />
            </div>

            {errors.amount && (
              <p className="mt-1 text-xs text-red-500">
                {errors.amount}
              </p>
            )}
          </div>

          {/* Payment Mode */}
          <div>
            <label className={labelClass}>
              Payment Mode <span className="text-red-500">*</span>
            </label>

            <select
              name="paymentMode"
              value={formData.paymentMode}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select payment mode</option>

              {paymentModes.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>

            {errors.paymentMode && (
              <p className="mt-1 text-xs text-red-500">
                {errors.paymentMode}
              </p>
            )}
          </div>

          {/* Status */}
          <div>
            <label className={labelClass}>
              Payment Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClass}
            >
              {incomeStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Reference */}
          <div className="md:col-span-2">
            <label className={labelClass}>
              Transaction / Reference ID
            </label>

            <input
              type="text"
              name="reference"
              value={formData.reference}
              onChange={handleChange}
              placeholder="Enter transaction ID / cheque number"
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className={labelClass}>
              Description
            </label>

            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter income description"
              className={inputClass}
            />
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label className={labelClass}>
              Notes
            </label>

            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional notes..."
              rows="4"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Saving..." : submitText}
        </button>
      </div>
    </form>
  );
}

export default IncomeForm;