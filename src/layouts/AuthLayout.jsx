import React from "react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          AUTHENTICATION CONTENT
          
          Login / Register / Forgot Password yahan render hoga
          Outlet React Router ka current auth page show karega.
      ====================================================== */}

      <Outlet />

    </div>
  );
}

export default AuthLayout;