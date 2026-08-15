// src/pages/expenses/AddExpense.jsx

import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaReceipt } from "react-icons/fa";
import ExpenseForm from "../../components/expense/ExpenseForm";
import { addExpense } from "../../services/expenseService";
function AddExpense() {
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    addExpense(data);

    navigate("/expenses");
  };

  return (
    <div className="space-y-6">

      <div className="flex items-center gap-3">
        <Link
          to="/expenses"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
        >
          <FaArrowLeft />
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Add Expense
          </h1>

          <p className="text-sm text-slate-500">
            Record a new society expense.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <FaReceipt />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Expense Information
            </h2>

            <p className="text-sm text-slate-500">
              Enter vendor payment and expense details.
            </p>
          </div>
        </div>

        <ExpenseForm
          onSubmit={handleSubmit}
          onCancel={() => navigate("/expenses")}
          submitText="Add Expense"
        />

      </div>

    </div>
  );
}

export default AddExpense;