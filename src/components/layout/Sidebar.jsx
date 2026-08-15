import { NavLink, Link } from "react-router-dom";

import {
  FaTachometerAlt,
  FaUsers,
  FaMoneyBillWave,
  FaFileInvoiceDollar,
  FaChartBar,
  FaClipboardList,
  FaCog,
  FaTimes,
  FaBuilding,
  FaUserCircle,
} from "react-icons/fa";

// =====================================================
// SIDEBAR MENU ITEMS
// =====================================================

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: FaTachometerAlt,
  },

  {
    name: "Residents",
    path: "/residents",
    icon: FaUsers,
  },

  {
    name: "Income",
    path: "/income",
    icon: FaMoneyBillWave,
  },

  {
    name: "Expenses",
    path: "/expenses",
    icon: FaFileInvoiceDollar,
  },

  {
    name: "Reports",
    path: "/reports",
    icon: FaChartBar,
  },

  {
    name: "Audit Logs",
    path: "/audit",
    icon: FaClipboardList,
  },

  {
    name: "Profile",
    path: "/profile",
    icon: FaUserCircle,
  },

  {
    name: "Settings",
    path: "/settings",
    icon: FaCog,
  },
];

// =====================================================
// SIDEBAR COMPONENT
// =====================================================

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* =================================================
          MOBILE OVERLAY
      ================================================== */}

      {isOpen && (
        <div
          className="
            fixed
            inset-0
            z-40
            bg-black/50
            backdrop-blur-sm
            lg:hidden
          "
          onClick={onClose}
        />
      )}

      {/* =================================================
          SIDEBAR
      ================================================== */}

      <aside
        className={`
          fixed
          left-0
          top-0
          z-50
          flex
          h-screen
          w-[270px]
          flex-col
          bg-slate-950
          text-white
          shadow-2xl

          transform
          transition-transform
          duration-300
          ease-in-out

          ${isOpen ? "translate-x-0" : "-translate-x-full"}

          lg:translate-x-0
        `}
      >
        {/* =================================================
            LOGO
        ================================================== */}

        <div
          className="
            flex
            h-[76px]
            shrink-0
            items-center
            justify-between
            border-b
            border-white/10
            px-4
          "
        >
          {/* Logo */}

          <Link
            to="/dashboard"
            onClick={onClose}
            className="
              flex
              items-center
              gap-3
              rounded-lg
              p-1
              transition
              hover:bg-white/5
            "
          >
            {/* Logo Icon */}

            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-br
                from-indigo-500
                to-violet-700
                shadow-lg
                shadow-indigo-600/20
              "
            >
              <FaBuilding className="text-base text-white" />
            </div>

            {/* Logo Text */}

            <div>
              <h1 className="text-[15px] font-bold leading-tight">
                Society Fund
              </h1>

              <p className="mt-1 text-[10px] text-slate-400">
                Transparency Dashboard
              </p>
            </div>
          </Link>

          {/* =================================================
              MOBILE CLOSE BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              text-slate-400
              transition
              hover:bg-white/10
              hover:text-white
              lg:hidden
            "
          >
            <FaTimes />
          </button>
        </div>

        {/* =================================================
            NAVIGATION
        ================================================== */}

        <nav
          className="
            flex-1
            overflow-y-auto
            px-3
            py-6
          "
        >
          {/* Heading */}

          <p
            className="
              mb-4
              px-3
              text-xs
              font-semibold
              uppercase
              tracking-[0.12em]
              text-slate-500
            "
          >
            Main Menu
          </p>

          {/* Menu */}

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                    group
                    flex
                    items-center
                    gap-4
                    rounded-xl
                    px-3
                    py-3
                    text-base
                    font-medium
                    transition-all
                    duration-200

                    ${
                      isActive
                        ? `
                          bg-gradient-to-r
                          from-indigo-600
                          to-indigo-500
                          text-white
                          shadow-lg
                          shadow-indigo-600/20
                        `
                        : `
                          text-slate-300
                          hover:bg-white/5
                          hover:text-white
                        `
                    }
                    `
                  }
                >
                  {/* Icon */}

                  <span
                    className="
                      flex
                      h-8
                      w-8
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      group-hover:bg-white/10
                    "
                  >
                    <Icon className="text-[15px]" />
                  </span>

                  {/* Text */}

                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* =================================================
            FOOTER
        ================================================== */}

        <div
          className="
            shrink-0
            border-t
            border-white/10
            p-4
          "
        >
          <div className="rounded-xl bg-white/5 p-3">
            <p className="text-xs font-semibold text-slate-300">
              Society Finance
            </p>

            <p className="mt-1 text-[10px] text-slate-500">
              Financial Management System
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;