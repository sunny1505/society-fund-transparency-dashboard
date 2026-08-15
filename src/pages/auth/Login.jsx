import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";

import { loginUser } from "../../services/authService";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const registeredEmail =
    location.state?.registeredEmail || "";

  const successMessage =
    location.state?.message || "";

  const [formData, setFormData] = useState({
    email: registeredEmail,
    password: "",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState(successMessage);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (registeredEmail) {
      setFormData((prev) => ({
        ...prev,
        email: registeredEmail,
      }));
    }
  }, [registeredEmail]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const result = await loginUser(
        formData.email,
        formData.password
      );

      if (result?.success === false) {
        setError(result.message || "Invalid email or password.");
        return;
      }

      // Dashboard access after successful login
      navigate("/dashboard", {
        replace: true,
      });

    } catch (err) {
      setError(
        err?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-slate-100">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8">

        {/* HEADER */}

        <div className="text-center mb-8">

          <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl">
            <FaSignInAlt />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Welcome Back
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Login to your Society Financial Dashboard
          </p>

        </div>

        {/* SUCCESS MESSAGE */}

        {message && (
          <div className="mb-5 rounded-lg bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
            {message}
          </div>
        )}

        {/* ERROR */}

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <div className="relative">

              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div>

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <div className="relative">

              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

          </div>

          {/* FORGOT PASSWORD */}

          <div className="flex justify-end">

            <Link
              to="/forgot-password"
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Forgot Password?
            </Link>

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 transition"
          >
            {loading ? "Signing In..." : "Login"}
          </button>

        </form>

        {/* REGISTER */}

        <div className="text-center mt-6 text-sm text-slate-600">

          Don't have an account?

          <Link
            to="/register"
            className="ml-1 font-semibold text-blue-600 hover:text-blue-700"
          >
            Create Account
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;