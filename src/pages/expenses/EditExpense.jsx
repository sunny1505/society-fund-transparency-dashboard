// src/pages/expenses/EditExpense.jsx

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaEdit } from "react-icons/fa";

import ExpenseForm from "../../components/expense/ExpenseForm";

import {
  getExpenseById,
  updateExpense,
} from "../../services/expenseService";

function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getExpenseById(id);

    setExpense(data);
    setLoading(false);
  }, [id]);

  const handleSubmit = (data) => {
    updateExpense(id, data);

    navigate("/expenses");
  };

  if (loading) {
    return (
      <div className="rounded-xl bg-white p-10 text-center">
        Loading expense...
      </div>
    );
  }

  if (!expense) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">

        <h2 className="text-xl font-bold text-red-700">
          Expense Not Found
        </h2>

        <p className="mt-2 text-sm text-red-600">
          The expense you are trying to edit does not exist.
        </p>

        <Link
          to="/expenses"
          className="mt-5 inline-block rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white"
        >
          Back to Expenses
        </Link>

      </div>
    );
  }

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
            Edit Expense
          </h1>

          <p className="text-sm text-slate-500">
            Update expense information.
          </p>
        </div>

      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <FaEdit />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Update Expense
            </h2>

            <p className="text-sm text-slate-500">
              Modify the selected expense record.
            </p>
          </div>

        </div>

        <ExpenseForm
          initialData={expense}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/expenses")}
          submitText="Update Expense"
        />

      </div>

    </div>
  );
}

export default EditExpense;