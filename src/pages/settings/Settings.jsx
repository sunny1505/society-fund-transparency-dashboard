import { useEffect, useState } from "react";
import {
  FaCog,
  FaBuilding,
  FaMoneyBillWave,
  FaUsers,
  FaBell,
  FaShieldAlt,
  FaDatabase,
  FaPalette,
  FaSave,
  FaPlus,
  FaEdit,
  FaTrash,
  FaDownload,
  FaUndo,
} from "react-icons/fa";

const defaultSettings = {
  general: {
    societyName: "Society Finance",
    address: "New Delhi, India",
    phone: "+91 98765 43210",
    email: "admin@society.com",
    financialYear: "2026-2027",
    currency: "INR",
    dateFormat: "DD MMM YYYY",
  },

  financial: {
    maintenanceFee: 5000,
    latePenalty: 500,
    reservePercentage: 10,
    paymentGraceDays: 7,
  },

  notifications: {
    paymentReminder: true,
    pendingDues: true,
    expenseAlert: true,
    reportNotification: true,
  },

  security: {
    sessionTimeout: 30,
    passwordExpiry: 90,
    auditLogging: true,
    loginProtection: true,
  },

  appearance: {
    theme: "light",
    compactTable: false,
    sidebarCollapsed: false,
  },
};

const defaultCategories = {
  income: [
    "Maintenance",
    "Parking",
    "Club House",
    "Interest",
    "Penalty",
    "Other Income",
  ],

  expense: [
    "Maintenance",
    "Security",
    "Cleaning",
    "Utilities",
    "Repairs",
    "Other Expense",
  ],
};

const defaultRoles = [
  {
    id: 1,
    name: "Administrator",
    description: "Full system access",
    permissions: ["All Modules", "Add", "Edit", "Delete", "Export"],
  },
  {
    id: 2,
    name: "Treasurer",
    description: "Financial management access",
    permissions: ["Income", "Expenses", "Reports", "Payments"],
  },
  {
    id: 3,
    name: "Auditor",
    description: "Read-only audit access",
    permissions: ["Reports", "Audit", "View"],
  },
  {
    id: 4,
    name: "Resident",
    description: "Resident-level access",
    permissions: ["Payments", "Profile", "View"],
  },
];

function Settings() {
  const [activeTab, setActiveTab] = useState("general");

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("societySettings");

    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultSettings;
      }
    }

    return defaultSettings;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("societyCategories");

    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultCategories;
      }
    }

    return defaultCategories;
  });

  const [roles] = useState(defaultRoles);

  const [newCategory, setNewCategory] = useState("");
  const [categoryType, setCategoryType] = useState("income");

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("societySettings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(
      "societyCategories",
      JSON.stringify(categories)
    );
  }, [categories]);

  const updateGeneral = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      general: {
        ...prev.general,
        [field]: value,
      },
    }));
  };

  const updateFinancial = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      financial: {
        ...prev.financial,
        [field]: value,
      },
    }));
  };

  const updateNotification = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value,
      },
    }));
  };

  const updateSecurity = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      security: {
        ...prev.security,
        [field]: value,
      },
    }));
  };

  const updateAppearance = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        [field]: value,
      },
    }));
  };

  const saveSettings = () => {
    localStorage.setItem(
      "societySettings",
      JSON.stringify(settings)
    );

    setMessage("Settings saved successfully.");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const addCategory = () => {
    const value = newCategory.trim();

    if (!value) return;

    const exists = categories[categoryType].some(
      (category) =>
        category.toLowerCase() === value.toLowerCase()
    );

    if (exists) {
      alert("Category already exists.");
      return;
    }

    setCategories((prev) => ({
      ...prev,
      [categoryType]: [
        ...prev[categoryType],
        value,
      ],
    }));

    setNewCategory("");
  };

  const deleteCategory = (type, category) => {
    const confirmed = window.confirm(
      `Delete "${category}" category?`
    );

    if (!confirmed) return;

    setCategories((prev) => ({
      ...prev,
      [type]: prev[type].filter(
        (item) => item !== category
      ),
    }));
  };

  const resetSettings = () => {
    const confirmed = window.confirm(
      "Reset all settings to default?"
    );

    if (!confirmed) return;

    setSettings(defaultSettings);
    setCategories(defaultCategories);

    localStorage.removeItem("societySettings");
    localStorage.removeItem("societyCategories");

    setMessage("Settings reset successfully.");
  };

  const exportSettings = () => {
    const data = {
      settings,
      categories,
      roles,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "society-settings.json";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const tabs = [
    {
      id: "general",
      label: "General",
      icon: <FaBuilding />,
    },
    {
      id: "financial",
      label: "Financial",
      icon: <FaMoneyBillWave />,
    },
    {
      id: "categories",
      label: "Categories",
      icon: <FaCog />,
    },
    {
      id: "roles",
      label: "Roles & Permissions",
      icon: <FaUsers />,
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: <FaBell />,
    },
    {
      id: "security",
      label: "Security",
      icon: <FaShieldAlt />,
    },
    {
      id: "appearance",
      label: "Appearance",
      icon: <FaPalette />,
    },
    {
      id: "data",
      label: "Data Management",
      icon: <FaDatabase />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-indigo-600">
              <FaCog />
              System Configuration
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Settings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage society financial, security and system preferences.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">

            <button
              onClick={exportSettings}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <FaDownload />
              Export
            </button>

            <button
              onClick={saveSettings}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <FaSave />
              Save Changes
            </button>

          </div>
        </div>

        {message && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            {message}
          </div>
        )}

        {/* Main Layout */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">

          {/* Sidebar */}

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">

            <div className="mb-3 px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Settings
            </div>

            <div className="flex gap-2 overflow-x-auto lg:block">

              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-w-max items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition lg:mb-1 lg:w-full ${
                    activeTab === tab.id
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {tab.icon}

                  <span>{tab.label}</span>
                </button>
              ))}

            </div>
          </aside>

          {/* Content */}

          <main>

            {/* GENERAL */}

            {activeTab === "general" && (
              <Section
                title="General Settings"
                description="Basic society information and regional preferences."
              >

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <Input
                    label="Society Name"
                    value={settings.general.societyName}
                    onChange={(e) =>
                      updateGeneral(
                        "societyName",
                        e.target.value
                      )
                    }
                  />

                  <Input
                    label="Contact Number"
                    value={settings.general.phone}
                    onChange={(e) =>
                      updateGeneral(
                        "phone",
                        e.target.value
                      )
                    }
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    value={settings.general.email}
                    onChange={(e) =>
                      updateGeneral(
                        "email",
                        e.target.value
                      )
                    }
                  />

                  <Input
                    label="Financial Year"
                    value={settings.general.financialYear}
                    onChange={(e) =>
                      updateGeneral(
                        "financialYear",
                        e.target.value
                      )
                    }
                  />

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Society Address
                    </label>

                    <textarea
                      value={settings.general.address}
                      onChange={(e) =>
                        updateGeneral(
                          "address",
                          e.target.value
                        )
                      }
                      rows="3"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>

                  <Select
                    label="Currency"
                    value={settings.general.currency}
                    onChange={(e) =>
                      updateGeneral(
                        "currency",
                        e.target.value
                      )
                    }
                    options={[
                      ["INR", "Indian Rupee (₹)"],
                      ["USD", "US Dollar ($)"],
                      ["AED", "UAE Dirham"],
                    ]}
                  />

                  <Select
                    label="Date Format"
                    value={settings.general.dateFormat}
                    onChange={(e) =>
                      updateGeneral(
                        "dateFormat",
                        e.target.value
                      )
                    }
                    options={[
                      ["DD MMM YYYY", "DD MMM YYYY"],
                      ["DD/MM/YYYY", "DD/MM/YYYY"],
                      ["MM/DD/YYYY", "MM/DD/YYYY"],
                      ["YYYY-MM-DD", "YYYY-MM-DD"],
                    ]}
                  />

                </div>

              </Section>
            )}

            {/* FINANCIAL */}

            {activeTab === "financial" && (
              <Section
                title="Financial Settings"
                description="Configure maintenance, penalty and reserve fund rules."
              >

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <Input
                    label="Default Maintenance Fee"
                    type="number"
                    value={settings.financial.maintenanceFee}
                    onChange={(e) =>
                      updateFinancial(
                        "maintenanceFee",
                        Number(e.target.value)
                      )
                    }
                  />

                  <Input
                    label="Late Payment Penalty"
                    type="number"
                    value={settings.financial.latePenalty}
                    onChange={(e) =>
                      updateFinancial(
                        "latePenalty",
                        Number(e.target.value)
                      )
                    }
                  />

                  <Input
                    label="Reserve Fund Percentage"
                    type="number"
                    value={settings.financial.reservePercentage}
                    onChange={(e) =>
                      updateFinancial(
                        "reservePercentage",
                        Number(e.target.value)
                      )
                    }
                  />

                  <Input
                    label="Payment Grace Period (Days)"
                    type="number"
                    value={settings.financial.paymentGraceDays}
                    onChange={(e) =>
                      updateFinancial(
                        "paymentGraceDays",
                        Number(e.target.value)
                      )
                    }
                  />

                </div>

                <InfoBox>
                  These settings can be used by the Income, Payment,
                  Dashboard and Reports modules for financial calculations.
                </InfoBox>

              </Section>
            )}

            {/* CATEGORIES */}

            {activeTab === "categories" && (
              <Section
                title="Financial Categories"
                description="Manage income and expense categories used throughout the system."
              >

                <div className="mb-6 flex flex-col gap-3 sm:flex-row">

                  <select
                    value={categoryType}
                    onChange={(e) =>
                      setCategoryType(e.target.value)
                    }
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option value="income">
                      Income Category
                    </option>

                    <option value="expense">
                      Expense Category
                    </option>
                  </select>

                  <input
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value)
                    }
                    placeholder="Enter category name"
                    className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />

                  <button
                    onClick={addCategory}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    <FaPlus />
                    Add
                  </button>

                </div>

                <CategoryList
                  title="Income Categories"
                  items={categories.income}
                  onDelete={(item) =>
                    deleteCategory("income", item)
                  }
                />

                <CategoryList
                  title="Expense Categories"
                  items={categories.expense}
                  onDelete={(item) =>
                    deleteCategory("expense", item)
                  }
                />

              </Section>
            )}

            {/* ROLES */}

            {activeTab === "roles" && (
              <Section
                title="Roles & Permissions"
                description="Control access levels for different system users."
              >

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                  {roles.map((role) => (
                    <div
                      key={role.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5"
                    >

                      <div className="mb-3 flex items-start justify-between">

                        <div>
                          <h3 className="font-bold text-slate-900">
                            {role.name}
                          </h3>

                          <p className="mt-1 text-xs text-slate-500">
                            {role.description}
                          </p>
                        </div>

                        <FaUsers className="text-indigo-500" />
                      </div>

                      <div className="flex flex-wrap gap-2">

                        {role.permissions.map(
                          (permission) => (
                            <span
                              key={permission}
                              className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                            >
                              {permission}
                            </span>
                          )
                        )}

                      </div>

                    </div>
                  ))}

                </div>

                <InfoBox>
                  Role-based access control should be enforced together
                  with PrivateRoute permissions when authentication is
                  connected to a backend.
                </InfoBox>

              </Section>
            )}

            {/* NOTIFICATIONS */}

            {activeTab === "notifications" && (
              <Section
                title="Notification Settings"
                description="Control important financial and system alerts."
              >

                <Toggle
                  title="Payment Reminders"
                  description="Notify residents about upcoming or overdue payments."
                  checked={settings.notifications.paymentReminder}
                  onChange={(value) =>
                    updateNotification(
                      "paymentReminder",
                      value
                    )
                  }
                />

                <Toggle
                  title="Pending Dues Alerts"
                  description="Show alerts for pending maintenance dues."
                  checked={settings.notifications.pendingDues}
                  onChange={(value) =>
                    updateNotification(
                      "pendingDues",
                      value
                    )
                  }
                />

                <Toggle
                  title="Expense Alerts"
                  description="Notify administrators about new or pending expenses."
                  checked={settings.notifications.expenseAlert}
                  onChange={(value) =>
                    updateNotification(
                      "expenseAlert",
                      value
                    )
                  }
                />

                <Toggle
                  title="Report Notifications"
                  description="Notify users when reports are generated."
                  checked={settings.notifications.reportNotification}
                  onChange={(value) =>
                    updateNotification(
                      "reportNotification",
                      value
                    )
                  }
                />

              </Section>
            )}

            {/* SECURITY */}

            {activeTab === "security" && (
              <Section
                title="Security Settings"
                description="Configure login and audit security controls."
              >

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <Input
                    label="Session Timeout (Minutes)"
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) =>
                      updateSecurity(
                        "sessionTimeout",
                        Number(e.target.value)
                      )
                    }
                  />

                  <Input
                    label="Password Expiry (Days)"
                    type="number"
                    value={settings.security.passwordExpiry}
                    onChange={(e) =>
                      updateSecurity(
                        "passwordExpiry",
                        Number(e.target.value)
                      )
                    }
                  />

                </div>

                <div className="mt-5">

                  <Toggle
                    title="Audit Logging"
                    description="Record important administrative actions."
                    checked={settings.security.auditLogging}
                    onChange={(value) =>
                      updateSecurity(
                        "auditLogging",
                        value
                      )
                    }
                  />

                  <Toggle
                    title="Login Protection"
                    description="Protect accounts from repeated failed login attempts."
                    checked={settings.security.loginProtection}
                    onChange={(value) =>
                      updateSecurity(
                        "loginProtection",
                        value
                      )
                    }
                  />

                </div>

              </Section>
            )}

            {/* APPEARANCE */}

            {activeTab === "appearance" && (
              <Section
                title="Appearance & Preferences"
                description="Customize the admin dashboard interface."
              >

                <Select
                  label="Theme"
                  value={settings.appearance.theme}
                  onChange={(e) =>
                    updateAppearance(
                      "theme",
                      e.target.value
                    )
                  }
                  options={[
                    ["light", "Light"],
                    ["dark", "Dark"],
                  ]}
                />

                <div className="mt-5">

                  <Toggle
                    title="Compact Tables"
                    description="Reduce table row spacing to show more records."
                    checked={settings.appearance.compactTable}
                    onChange={(value) =>
                      updateAppearance(
                        "compactTable",
                        value
                      )
                    }
                  />

                  <Toggle
                    title="Collapsed Sidebar"
                    description="Keep the admin sidebar collapsed by default."
                    checked={settings.appearance.sidebarCollapsed}
                    onChange={(value) =>
                      updateAppearance(
                        "sidebarCollapsed",
                        value
                      )
                    }
                  />

                </div>

              </Section>
            )}

            {/* DATA */}

            {activeTab === "data" && (
              <Section
                title="Data Management"
                description="Export configuration and manage application data."
              >

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                  <ActionCard
                    icon={<FaDownload />}
                    title="Export Settings"
                    description="Download current system configuration as JSON."
                    button="Export"
                    onClick={exportSettings}
                  />

                  <ActionCard
                    icon={<FaDatabase />}
                    title="Backup Configuration"
                    description="Create a local backup of settings and categories."
                    button="Create Backup"
                    onClick={exportSettings}
                  />

                  <ActionCard
                    icon={<FaUndo />}
                    title="Reset Settings"
                    description="Restore system settings to their default values."
                    button="Reset"
                    danger
                    onClick={resetSettings}
                  />

                </div>

                <InfoBox>
                  Financial records such as Income, Expenses and Payments
                  should not be deleted from this screen. Use their
                  respective modules and audit logs for record management.
                </InfoBox>

              </Section>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

      <div className="mb-6 border-b border-slate-100 pb-5">

        <h2 className="text-xl font-bold text-slate-900">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>

      </div>

      {children}

    </section>
  );
}

function Input({
  label,
  ...props
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <input
        {...props}
        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}

function Select({
  label,
  options,
  ...props
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <select
        {...props}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        {options.map(([value, label]) => (
          <option
            key={value}
            value={value}
          >
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-4 last:border-0">

      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          {title}
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked
            ? "bg-indigo-600"
            : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
            checked
              ? "left-6"
              : "left-1"
          }`}
        />
      </button>

    </div>
  );
}

function CategoryList({
  title,
  items,
  onDelete,
}) {
  return (
    <div className="mb-6">

      <h3 className="mb-3 text-sm font-bold text-slate-800">
        {title}
      </h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

        {items.map((item) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
          >

            <span className="text-sm text-slate-700">
              {item}
            </span>

            <button
              onClick={() => onDelete(item)}
              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
              title="Delete category"
            >
              <FaTrash />
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

function ActionCard({
  icon,
  title,
  description,
  button,
  onClick,
  danger = false,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        {icon}
      </div>

      <h3 className="font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        {description}
      </p>

      <button
        onClick={onClick}
        className={`mt-4 rounded-xl px-4 py-2 text-sm font-semibold ${
          danger
            ? "bg-red-50 text-red-600 hover:bg-red-100"
            : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
        }`}
      >
        {button}
      </button>

    </div>
  );
}

function InfoBox({ children }) {
  return (
    <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-700">
      {children}
    </div>
  );
}

export default Settings;