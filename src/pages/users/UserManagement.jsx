import { useEffect, useMemo, useState } from "react";
import {
  FaSearch,
  FaUserPlus,
  FaTrash,
  FaCircle,
} from "react-icons/fa";

import {
  createUser,
  deleteUser,
  getAllUsers,
} from "../../services/authService";

import {
  ROLE_LABELS,
  USER_ROLES,
} from "../../data/users";

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    state: "",
    city: "",
    role: USER_ROLES.CUSTOMER,
    message: "",
  });

  const [message, setMessage] = useState("");

  const loadUsers = () => {
    setUsers(getAllUsers());
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");

    try {
      if (
        !form.name ||
        !form.email ||
        !form.mobile ||
        !form.password
      ) {
        setMessage(
          "Please fill all required fields."
        );

        return;
      }

      createUser(form);

      setForm({
        name: "",
        email: "",
        mobile: "",
        password: "",
        state: "",
        city: "",
        role: USER_ROLES.CUSTOMER,
        message: "",
      });

      setMessage(
        "User created successfully."
      );

      loadUsers();
    } catch (error) {
      setMessage(
        error.message ||
          "Unable to create user."
      );
    }
  };

  const handleDelete = (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this user?"
      );

    if (!confirmed) {
      return;
    }

    try {
      deleteUser(id);

      loadUsers();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const filteredUsers = useMemo(() => {
    const value =
      search.toLowerCase();

    return users.filter(
      (user) =>
        user.name
          ?.toLowerCase()
          .includes(value) ||
        user.email
          ?.toLowerCase()
          .includes(value) ||
        user.mobile
          ?.toLowerCase()
          .includes(value) ||
        user.city
          ?.toLowerCase()
          .includes(value)
    );
  }, [users, search]);

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Administration
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              User Management
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Register, monitor and manage dashboard users.
            </p>
          </div>

          <div className="rounded-xl bg-indigo-50 px-4 py-3">
            <p className="text-xs text-indigo-600">
              Total Users
            </p>

            <p className="text-2xl font-bold text-indigo-700">
              {users.length}
            </p>
          </div>

        </div>
      </div>

      {/* Registration */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        <div className="mb-6 flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <FaUserPlus />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">
              Register New User
            </h2>

            <p className="text-xs text-slate-500">
              Add an owner, admin, staff or customer.
            </p>
          </div>

        </div>

        {message && (
          <div className="mb-5 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name *"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
          />

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address *"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
          />

          <input
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="Mobile Number *"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
          />

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password *"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
          />

          <input
            name="state"
            value={form.state}
            onChange={handleChange}
            placeholder="State"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
          >
            <option value={USER_ROLES.CUSTOMER}>
              Customer
            </option>

            <option value={USER_ROLES.DEALER}>
              Dealer / Staff
            </option>

            <option value={USER_ROLES.ADMIN}>
              Admin / Treasurer
            </option>

            <option value={USER_ROLES.OWNER}>
              Owner
            </option>
          </select>

          <input
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Registration Message"
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 md:col-span-2"
          />

          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <FaUserPlus className="mr-2 inline" />
            Register User
          </button>

        </form>
      </div>

      {/* Search */}

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

        <div className="relative">

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search name, email, mobile or city..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500"
          />

        </div>

      </div>

      {/* User List */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="min-w-[1050px] w-full">

            <thead className="bg-slate-50">

              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">

                <th className="px-5 py-4">
                  User
                </th>

                <th className="px-5 py-4">
                  Contact
                </th>

                <th className="px-5 py-4">
                  Location
                </th>

                <th className="px-5 py-4">
                  Role
                </th>

                <th className="px-5 py-4">
                  Registered
                </th>

                <th className="px-5 py-4">
                  Status
                </th>

                <th className="px-5 py-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredUsers.map(
                (user) => (
                  <tr
                    key={user.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >

                    <td className="px-5 py-4">

                      <div>
                        <p className="font-semibold text-slate-900">
                          {user.name}
                        </p>

                        <p className="text-xs text-slate-400">
                          {user.message || "No message"}
                        </p>
                      </div>

                    </td>

                    <td className="px-5 py-4">

                      <p className="text-sm text-slate-700">
                        {user.email}
                      </p>

                      <p className="text-xs text-slate-400">
                        {user.mobile}
                      </p>

                    </td>

                    <td className="px-5 py-4">

                      <p className="text-sm text-slate-700">
                        {user.city}
                      </p>

                      <p className="text-xs text-slate-400">
                        {user.state}
                      </p>

                    </td>

                    <td className="px-5 py-4">

                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                        {ROLE_LABELS[user.role]}
                      </span>

                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {user.registeredAt
                        ? new Date(
                            user.registeredAt
                          ).toLocaleString(
                            "en-IN"
                          )
                        : "-"}
                    </td>

                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                          user.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <FaCircle className="text-[7px]" />

                        {user.isActive
                          ? "Online"
                          : "Offline"}
                      </span>

                    </td>

                    <td className="px-5 py-4">

                      <button
                        onClick={() =>
                          handleDelete(user.id)
                        }
                        className="rounded-lg border border-red-200 p-2 text-red-500 hover:bg-red-50"
                        title="Delete User"
                      >
                        <FaTrash />
                      </button>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

        {filteredUsers.length === 0 && (
          <div className="px-5 py-12 text-center">

            <p className="font-semibold text-slate-700">
              No users found
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Registered users will appear here.
            </p>

          </div>
        )}

      </div>

    </div>
  );
};

export default UserManagement;