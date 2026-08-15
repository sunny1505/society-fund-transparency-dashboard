import { Link } from "react-router-dom";
import {
  FaChartLine,
  FaCalendarAlt,
  FaFileInvoiceDollar,
  FaArrowRight,
  FaDownload,
  FaHistory,
  FaChartPie,
} from "react-icons/fa";

function Reports() {
  const reportCards = [
    {
      title: "Monthly Report",
      description:
        "View monthly income, expenses, collections and financial summary.",
      icon: FaCalendarAlt,
      path: "/reports/monthly",
      label: "View Monthly Report",
    },
    {
      title: "Quarterly Report",
      description:
        "Analyze income and expenses across the selected quarter.",
      icon: FaChartLine,
      path: "/reports/quarterly",
      label: "View Quarterly Report",
    },
    {
      title: "Annual Report",
      description:
        "View complete yearly financial performance and summaries.",
      icon: FaChartPie,
      path: "/reports/annual",
      label: "View Annual Report",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-600">
          <FaFileInvoiceDollar />
          <span>Society Finance</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Financial Reports
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Generate and review society financial reports.
            </p>
          </div>

          <Link
            to="/audit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <FaHistory />
            Transaction History
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FaChartLine />
            </div>

            <span className="text-xs font-medium text-slate-400">
              Reports
            </span>
          </div>

          <p className="text-sm text-slate-500">Available Reports</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">3</h2>

          <p className="mt-1 text-xs text-slate-400">
            Monthly, quarterly and annual
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <FaFileInvoiceDollar />
            </div>

            <span className="text-xs font-medium text-slate-400">
              Finance
            </span>
          </div>

          <p className="text-sm text-slate-500">Financial Tracking</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Income & Expense
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Complete financial overview
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <FaChartPie />
            </div>

            <span className="text-xs font-medium text-slate-400">
              Analytics
            </span>
          </div>

          <p className="text-sm text-slate-500">Financial Analysis</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Available
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Income vs expense analysis
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <FaDownload />
            </div>

            <span className="text-xs font-medium text-slate-400">
              Export
            </span>
          </div>

          <p className="text-sm text-slate-500">Report Documents</p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            PDF Ready
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Downloadable financial statements
          </p>
        </div>
      </div>

      {/* Report Cards */}
      <div className="mb-6">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            Financial Reports
          </h2>

          <p className="text-sm text-slate-500">
            Select a report type to view detailed financial information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {reportCards.map((report) => {
            const Icon = report.icon;

            return (
              <div
                key={report.path}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={20} />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                    Report
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {report.title}
                </h3>

                <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">
                  {report.description}
                </p>

                <Link
                  to={report.path}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-600 hover:text-white"
                >
                  {report.label}
                  <FaArrowRight />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reporting Features */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Reporting Features
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Financial transparency and audit-ready reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <FaCalendarAlt className="mb-3 text-indigo-600" />

            <h3 className="font-semibold text-slate-900">
              Monthly Reports
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Track monthly income and expenses.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <FaChartLine className="mb-3 text-emerald-600" />

            <h3 className="font-semibold text-slate-900">
              Annual Analysis
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Analyze yearly financial performance.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <FaDownload className="mb-3 text-purple-600" />

            <h3 className="font-semibold text-slate-900">
              PDF Statements
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Download financial statements for records.
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <FaHistory className="mb-3 text-amber-600" />

            <h3 className="font-semibold text-slate-900">
              Audit History
            </h3>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Review transaction and audit logs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;