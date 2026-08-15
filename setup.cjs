const fs = require("fs");
const path = require("path");

const folders = [
  "src/assets/images",
  "src/assets/icons",
  "src/assets/logo",
  "src/assets/avatar",
  "src/assets/backgrounds",
  "src/assets/illustration",
  "src/assets/fonts",

  "src/components/common",
  "src/components/layout",
  "src/components/dashboard",
  "src/components/residents",
  "src/components/income",
  "src/components/expense",
  "src/components/reports",
  "src/components/audit",
  "src/components/ui",

  "src/layouts",

  "src/pages/auth",
  "src/pages/dashboard",
  "src/pages/society",
  "src/pages/residents",
  "src/pages/income",
  "src/pages/expenses",
  "src/pages/vendors",
  "src/pages/payments",
  "src/pages/reports",
  "src/pages/audit",
  "src/pages/profile",
  "src/pages/settings",
  "src/pages/notfound",

  "src/routes",
  "src/data",
  "src/services",
  "src/hooks",
  "src/context",
  "src/utils",
  "src/styles",
];

folders.forEach((folder) => {
  const folderPath = path.join(__dirname, folder);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Created:", folder);
  } else {
    console.log("Already Exists:", folder);
  }
});

console.log("\n✅ Folder Structure Created Successfully!");


/*create file code*/

const files = [
  // Root Files
  "src/App.jsx",
  "src/main.jsx",

  // Layouts
  "src/layouts/AdminLayout.jsx",
  "src/layouts/ResidentLayout.jsx",
  "src/layouts/AuthLayout.jsx",

  // Routes
  "src/routes/AppRoutes.jsx",
  "src/routes/PrivateRoute.jsx",
  "src/routes/PublicRoute.jsx",

  // Pages
  "src/pages/auth/Login.jsx",
  "src/pages/dashboard/Dashboard.jsx",
  "src/pages/society/SocietyInformation.jsx",

  "src/pages/residents/ResidentList.jsx",
  "src/pages/residents/AddResident.jsx",
  "src/pages/residents/EditResident.jsx",
  "src/pages/residents/ResidentDetails.jsx",

  "src/pages/income/IncomeList.jsx",
  "src/pages/income/AddIncome.jsx",
  "src/pages/income/EditIncome.jsx",
  "src/pages/income/IncomeDetails.jsx",

  "src/pages/expenses/ExpenseList.jsx",
  "src/pages/expenses/AddExpense.jsx",
  "src/pages/expenses/EditExpense.jsx",
  "src/pages/expenses/ExpenseDetails.jsx",

  "src/pages/vendors/VendorList.jsx",
  "src/pages/vendors/VendorDetails.jsx",

  "src/pages/payments/PaymentHistory.jsx",

  "src/pages/reports/MonthlyReport.jsx",
  "src/pages/reports/QuarterlyReport.jsx",
  "src/pages/reports/AnnualReport.jsx",

  "src/pages/audit/AuditLogs.jsx",

  "src/pages/profile/Profile.jsx",

  "src/pages/settings/Settings.jsx",

  "src/pages/notfound/NotFound.jsx",

  // Styles
  "src/styles/globals.css",
  "src/styles/variables.css",
  "src/styles/components.css",
];

files.forEach((file) => {
  const filePath = path.join(__dirname, file);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "");
    console.log("Created File:", file);
  } else {
    console.log("Already Exists:", file);
  }
});

console.log("\n✅ Core Files Created Successfully!");

/*file list*/

// =======================
// Create Empty Files
// =======================

const createFiles = [
  // Components - Common
  "src/components/common/Button.jsx",
  "src/components/common/Input.jsx",
  "src/components/common/Select.jsx",
  "src/components/common/TextArea.jsx",
  "src/components/common/SearchBar.jsx",
  "src/components/common/Loader.jsx",
  "src/components/common/Modal.jsx",
  "src/components/common/EmptyState.jsx",

  // Layout
  "src/components/layout/Sidebar.jsx",
  "src/components/layout/Navbar.jsx",
  "src/components/layout/Footer.jsx",
  "src/components/layout/PageHeader.jsx",

  // Dashboard
  "src/components/dashboard/SummaryCard.jsx",
  "src/components/dashboard/QuickAction.jsx",
  "src/components/dashboard/RecentTransactions.jsx",
  "src/components/dashboard/ExpenseCategoryChart.jsx",
  "src/components/dashboard/IncomeExpenseChart.jsx",
  "src/components/dashboard/CollectionChart.jsx",

  // Residents
  "src/components/residents/ResidentCard.jsx",
  "src/components/residents/ResidentTable.jsx",
  "src/components/residents/ResidentForm.jsx",

  // Income
  "src/components/income/IncomeTable.jsx",
  "src/components/income/IncomeForm.jsx",

  // Expense
  "src/components/expense/ExpenseTable.jsx",
  "src/components/expense/ExpenseForm.jsx",
  "src/components/expense/InvoiceUpload.jsx",

  // Reports
  "src/components/reports/ReportCard.jsx",
  "src/components/reports/ReportFilter.jsx",

  // Audit
  "src/components/audit/AuditTable.jsx",

  // UI
  "src/components/ui/Badge.jsx",
  "src/components/ui/Status.jsx",
  "src/components/ui/Pagination.jsx",
  "src/components/ui/ConfirmDialog.jsx",

  // Data
  "src/data/dashboardData.js",
  "src/data/residents.js",
  "src/data/income.js",
  "src/data/expenses.js",
  "src/data/vendors.js",
  "src/data/reports.js",
  "src/data/audit.js",

  // Services
  "src/services/api.js",
  "src/services/authService.js",
  "src/services/dashboardService.js",
  "src/services/incomeService.js",
  "src/services/expenseService.js",
  "src/services/residentService.js",
  "src/services/reportService.js",

  // Hooks
  "src/hooks/useAuth.js",
  "src/hooks/useFetch.js",
  "src/hooks/usePagination.js",

  // Context
  "src/context/AuthContext.jsx",
  "src/context/ThemeContext.jsx",
  "src/context/DashboardContext.jsx",

  // Utils
  "src/utils/formatCurrency.js",
  "src/utils/formatDate.js",
  "src/utils/constants.js",
  "src/utils/validation.js",
  "src/utils/helpers.js",
];

createFiles.forEach((file) => {
  const filePath = path.join(__dirname, file);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "");
    console.log("Created File:", file);
  } else {
    console.log("Already Exists:", file);
  }
});

console.log("\n🎉 All Component Files Created Successfully!");



// =========================================
// Auto Generate React Component
// =========================================

function createReactComponent(filePath) {
  const ext = path.extname(filePath);

  if (ext !== ".jsx") return;

  const componentName = path.basename(filePath, ".jsx");

  const content = `function ${componentName}() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">${componentName}</h1>
    </div>
  );
}

export default ${componentName};
`;

  fs.writeFileSync(filePath, content);
}

const allFiles = [...files, ...createFiles];

allFiles.forEach((file) => {
  const fullPath = path.join(__dirname, file);

  if (
    fs.existsSync(fullPath) &&
    path.extname(fullPath) === ".jsx"
  ) {
    const currentContent = fs.readFileSync(fullPath, "utf8").trim();

    if (currentContent === "") {
      createReactComponent(fullPath);
      console.log("✅ Added Component:", file);
    }
  }
});

console.log("\n🚀 React Components Generated Successfully!");