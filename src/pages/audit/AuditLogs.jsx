import { useMemo, useState } from "react";
import {
  FaFilePdf,
  FaSearch,
  FaDownload,
  FaHistory,
  FaMoneyBillWave,
  FaArrowUp,
  FaArrowDown,
  FaBalanceScale,
} from "react-icons/fa";

import {
  getAuditTransactions,
  getAuditSummary,
} from "../../services/auditService";

function AuditLogs() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const transactions = useMemo(
    () => getAuditTransactions(),
    []
  );

  const summary = useMemo(
    () => getAuditSummary(),
    []
  );

  const filteredTransactions =
    transactions.filter((item) => {
      const searchText =
        `${item.title} ${item.category} ${item.description}`
          .toLowerCase();

      const matchesSearch =
        searchText.includes(
          search.toLowerCase()
        );

      const matchesType =
        type === "All" ||
        item.type === type;

      return (
        matchesSearch &&
        matchesType
      );
    });

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString(
      "en-IN"
    )}`;

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const downloadCSV = () => {
    const headers = [
      "Date",
      "Type",
      "Title",
      "Category",
      "Amount",
      "Status",
    ];

    const rows =
      filteredTransactions.map(
        (item) => [
          formatDate(item.date),
          item.type,
          item.title,
          item.category,
          item.amount,
          item.status,
        ]
      );

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(
              /"/g,
              '""'
            )}"`
          )
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob(
      [csv],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      "audit-transaction-history.csv";

    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-slate-900 p-3 text-white">
              <FaHistory />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Audit & Reporting
              </h1>

              <p className="text-sm text-slate-500">
                Audit-ready financial documentation
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={downloadCSV}
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          <FaDownload />
          Export Transactions
        </button>
      </div>


      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

        <SummaryCard
          icon={<FaArrowUp />}
          title="Total Income"
          value={formatCurrency(
            summary.totalIncome
          )}
        />

        <SummaryCard
          icon={<FaArrowDown />}
          title="Total Expenses"
          value={formatCurrency(
            summary.totalExpenses
          )}
        />

        <SummaryCard
          icon={<FaBalanceScale />}
          title="Available Balance"
          value={formatCurrency(
            summary.balance
          )}
        />

        <SummaryCard
          icon={<FaMoneyBillWave />}
          title="Pending Amount"
          value={formatCurrency(
            summary.pendingAmount
          )}
        />

        <SummaryCard
          icon={<FaHistory />}
          title="Transactions"
          value={summary.totalTransactions}
        />

      </div>


      {/* Audit Status */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Audit Documentation Status
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Financial transaction records are
              available for audit review.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

            <span className="text-sm font-semibold text-green-600">
              Audit Ready
            </span>
          </div>

        </div>
      </div>


      {/* Filters */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row">

          <div className="relative flex-1">

            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-slate-500"
            />

          </div>

          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value)
            }
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none"
          >
            <option value="All">
              All Transactions
            </option>

            <option value="Income">
              Income
            </option>

            <option value="Expense">
              Expense
            </option>
          </select>

        </div>
      </div>


      {/* Transaction Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="min-w-[900px] w-full">

            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-4 text-left text-xs font-bold uppercase text-slate-500">
                  Date
                </th>

                <th className="px-5 py-4 text-left text-xs font-bold uppercase text-slate-500">
                  Type
                </th>

                <th className="px-5 py-4 text-left text-xs font-bold uppercase text-slate-500">
                  Transaction
                </th>

                <th className="px-5 py-4 text-left text-xs font-bold uppercase text-slate-500">
                  Category
                </th>

                <th className="px-5 py-4 text-right text-xs font-bold uppercase text-slate-500">
                  Amount
                </th>

                <th className="px-5 py-4 text-center text-xs font-bold uppercase text-slate-500">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredTransactions.length > 0 ? (
                filteredTransactions.map(
                  (item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(item.date)}
                      </td>

                      <td className="px-5 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.type ===
                            "Income"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.type}
                        </span>

                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {item.title}
                        </p>

                        {item.description && (
                          <p className="mt-1 text-xs text-slate-500">
                            {item.description}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {item.category}
                      </td>

                      <td
                        className={`px-5 py-4 text-right font-bold ${
                          item.type ===
                          "Income"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {item.type ===
                        "Income"
                          ? "+"
                          : "-"}
                        {formatCurrency(
                          item.amount
                        )}
                      </td>

                      <td className="px-5 py-4 text-center">

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          {item.status}
                        </span>

                      </td>
                    </tr>
                  )
                )
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No transaction records found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* Footer Documentation */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <h3 className="font-bold text-slate-900">
              Audit Documentation
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Total {summary.totalTransactions} financial
              transactions are available for audit review.
            </p>
          </div>

          <button
            onClick={downloadCSV}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <FaDownload />
            Download Statement
          </button>

        </div>

      </div>

    </div>
  );
}


function SummaryCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <p className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </p>
        </div>

        <div className="rounded-xl bg-slate-100 p-3 text-slate-700">
          {icon}
        </div>

      </div>

    </div>
  );
}

export default AuditLogs;