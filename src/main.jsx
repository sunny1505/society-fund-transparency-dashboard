import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";


// ============================================================
// AUTHENTICATION CONTEXT
// Login / Register / Logout / Current User manage karne ke liye
// ============================================================
import { AuthProvider } from "./context/AuthContext";


import "./index.css";
import "./styles/globals.css";
import "./styles/variables.css";
import "./styles/components.css";


import "react-toastify/dist/ReactToastify.css";
import "react-circular-progressbar/dist/styles.css";
import "react-calendar/dist/Calendar.css";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      {/* ======================================================
          AUTH PROVIDER
          Puri application ko authentication state provide karega.
          
          Iske through:
          - Login
          - Register
          - Logout
          - Current logged-in user
          - Authentication status
          
          available rahega.
      ====================================================== */}

      <AuthProvider>

        <App />

      </AuthProvider>

    </BrowserRouter>

  </React.StrictMode>
);