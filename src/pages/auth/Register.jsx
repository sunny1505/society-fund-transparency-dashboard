import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";

import { registerUser } from "../../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    role: "customer",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

    if (
      !formData.name ||
      !formData.email ||
      !formData.mobile ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password and confirm password do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const result = await registerUser({
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
        role: formData.role,
      });

      if (result?.success === false) {
        setError(result.message || "Registration failed.");
        return;
      }

      // Registered email login page par automatically pass hoga
      navigate("/login", {
        replace: true,
        state: {
          registeredEmail: formData.email,
          message: "Registration successful. Please login.",
        },
      });

    } catch (err) {
      setError(
        err?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-slate-100">

      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6 sm:p-8">

        {/* HEADER */}

        <div className="text-center mb-8">

          <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl">
            <FaUser />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Create Account
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Register to access the Society Financial Dashboard
          </p>

        </div>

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

          {/* NAME */}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>

            <div className="relative">

              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-3 outline-none focus:border-blue-500"
              />

            </div>
          </div>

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

          {/* MOBILE */}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Mobile Number
            </label>

            <div className="relative">

              <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter mobile number"
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-3 outline-none focus:border-blue-500"
              />

            </div>
          </div>

          {/* ROLE */}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              User Role
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            >
              <option value="customer">Customer</option>
              <option value="owner">Owner</option>
              <option value="dealer">Dealer</option>
            </select>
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
                placeholder="Create password"
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-3 outline-none focus:border-blue-500"
              />

            </div>
          </div>

          {/* CONFIRM PASSWORD */}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Confirm Password
            </label>

            <div className="relative">

              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-3 outline-none focus:border-blue-500"
              />

            </div>
          </div>

          {/* SUBMIT */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* LOGIN */}

        <div className="text-center mt-6 text-sm text-slate-600">

          Already have an account?

          <Link
            to="/login"
            className="ml-1 font-semibold text-blue-600 hover:text-blue-700"
          >
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;