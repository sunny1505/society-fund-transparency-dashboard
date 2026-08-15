import { Routes, Route, Navigate } from "react-router-dom";

// =====================================================
// AUTH / PROTECTION
// =====================================================

import ProtectedRoute from "../components/auth/ProtectedRoute";

// =====================================================
// LAYOUTS
// =====================================================

import AdminLayout from "../layouts/AdminLayout";
import AuthLayout from "../layouts/AuthLayout";

// =====================================================
// AUTHENTICATION
// =====================================================

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";

// =====================================================
// DASHBOARD
// =====================================================

import Dashboard from "../pages/dashboard/Dashboard";

// =====================================================
// SOCIETY
// =====================================================

import SocietyInformation from "../pages/society/SocietyInformation";

// =====================================================
// RESIDENTS
// =====================================================

import Residents from "../pages/residents/Residents";
import AddResident from "../pages/residents/AddResident";
import EditResident from "../pages/residents/EditResident";
import ResidentDetails from "../pages/residents/ResidentDetails";

// =====================================================
// INCOME
// =====================================================

import IncomeList from "../pages/income/IncomeList";
import AddIncome from "../pages/income/AddIncome";
import EditIncome from "../pages/income/EditIncome";
import IncomeDetails from "../pages/income/IncomeDetails";

// =====================================================
// EXPENSES
// =====================================================

import ExpenseList from "../pages/expenses/ExpenseList";
import AddExpense from "../pages/expenses/AddExpense";
import EditExpense from "../pages/expenses/EditExpense";
import ExpenseDetails from "../pages/expenses/ExpenseDetails";

// =====================================================
// VENDORS
// =====================================================

import VendorList from "../pages/vendors/VendorList";
import VendorDetails from "../pages/vendors/VendorDetails";

// =====================================================
// PAYMENTS
// =====================================================

import PaymentHistory from "../pages/payments/PaymentHistory";

// =====================================================
// REPORTS
// =====================================================

import Reports from "../pages/reports/Reports";
import MonthlyReport from "../pages/reports/MonthlyReport";
import QuarterlyReport from "../pages/reports/QuarterlyReport";
import AnnualReport from "../pages/reports/AnnualReport";

// =====================================================
// AUDIT
// =====================================================

import AuditLogs from "../pages/audit/AuditLogs";

// =====================================================
// PROFILE
// =====================================================

import Profile from "../pages/profile/Profile";

// =====================================================
// SETTINGS
// =====================================================

import Settings from "../pages/settings/Settings";

// =====================================================
// 404
// =====================================================

import NotFound from "../pages/notfound/NotFound";

function AppRoutes() {
  return (
    <Routes>

      {/* =====================================================
          DEFAULT / ROOT
          First-time visitor goes to REGISTER
      ====================================================== */}

      <Route
        path="/"
        element={<Navigate to="/register" replace />}
      />

      {/* =====================================================
          AUTHENTICATION ROUTES
          These routes DO NOT use AdminLayout
      ====================================================== */}

      <Route element={<AuthLayout />}>

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* FORGOT PASSWORD */}
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

      </Route>

      {/* =====================================================
          PROTECTED ADMIN AREA
          
          IMPORTANT:
          Dashboard and all financial modules are protected.
          User must login first.
      ====================================================== */}

      <Route element={<ProtectedRoute />}>

        <Route element={<AdminLayout />}>

          {/* =================================================
              DASHBOARD
          ================================================== */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* =================================================
              SOCIETY
          ================================================== */}

          <Route
            path="/society"
            element={<SocietyInformation />}
          />

          {/* =================================================
              RESIDENTS
          ================================================== */}

          <Route
            path="/residents"
            element={<Residents />}
          />

          <Route
            path="/residents/add"
            element={<AddResident />}
          />

          <Route
            path="/residents/edit/:id"
            element={<EditResident />}
          />

          <Route
            path="/residents/:id"
            element={<ResidentDetails />}
          />

          {/* =================================================
              INCOME
          ================================================== */}

          <Route
            path="/income"
            element={<IncomeList />}
          />

          <Route
            path="/income/add"
            element={<AddIncome />}
          />

          <Route
            path="/income/edit/:id"
            element={<EditIncome />}
          />

          <Route
            path="/income/:id"
            element={<IncomeDetails />}
          />

          {/* =================================================
              EXPENSES
          ================================================== */}

          <Route
            path="/expenses"
            element={<ExpenseList />}
          />

          <Route
            path="/expenses/add"
            element={<AddExpense />}
          />

          <Route
            path="/expenses/edit/:id"
            element={<EditExpense />}
          />

          <Route
            path="/expenses/:id"
            element={<ExpenseDetails />}
          />

          {/* =================================================
              VENDORS
          ================================================== */}

          <Route
            path="/vendors"
            element={<VendorList />}
          />

          <Route
            path="/vendors/:id"
            element={<VendorDetails />}
          />

          {/* =================================================
              PAYMENTS
          ================================================== */}

          <Route
            path="/payments"
            element={<PaymentHistory />}
          />

          {/* =================================================
              REPORTS
          ================================================== */}

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/reports/monthly"
            element={<MonthlyReport />}
          />

          <Route
            path="/reports/quarterly"
            element={<QuarterlyReport />}
          />

          <Route
            path="/reports/annual"
            element={<AnnualReport />}
          />

          {/* =================================================
              AUDIT
          ================================================== */}

          <Route
            path="/audit"
            element={<AuditLogs />}
          />

          {/* =================================================
              PROFILE
          ================================================== */}

          <Route
            path="/profile"
            element={<Profile />}
          />

          {/* =================================================
              SETTINGS
          ================================================== */}

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

      </Route>

      {/* =====================================================
          404
      ====================================================== */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default AppRoutes;