import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaBars,
  FaBell,
  FaChevronDown,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

// =====================================================
// TOPBAR
// =====================================================

function Topbar({ onMenuClick }) {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // ===================================================
  // LOAD LOGGED IN USER
  // ===================================================

  useEffect(() => {
    try {
      const storedUser =
        localStorage.getItem("loggedInUser") ||
        localStorage.getItem("user");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Unable to load user:", error);
    }
  }, []);

  // ===================================================
  // USER NAME
  // ===================================================

  const userName =
    user?.name ||
    user?.fullName ||
    user?.firstName ||
    "Admin";

  const userRole =
    user?.role ||
    "Admin";

  const userImage =
    user?.profileImage ||
    user?.image ||
    user?.avatar ||
    null;

  // ===================================================
  // LOGOUT
  // ===================================================

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("user");
    localStorage.removeItem("authUser");

    window.location.href = "/login";
  };

  return (
    <header
      className="
        sticky
        top-0
        z-30
        flex
        h-[70px]
        w-full
        items-center
        justify-between
        border-b
        border-slate-200
        bg-white
        px-4
        shadow-sm
        sm:px-6
      "
    >
      {/* =================================================
          LEFT SIDE
      ================================================== */}

      <div className="flex items-center gap-3">

        {/* =================================================
            MOBILE MENU BUTTON
        ================================================== */}

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-slate-200
            bg-white
            text-slate-700
            shadow-sm
            transition
            hover:bg-slate-50
            hover:text-indigo-600
            lg:hidden
          "
        >
          <FaBars className="text-lg" />
        </button>

        {/* Page Brand */}

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-slate-800">
            Society Fund
          </p>

          <p className="text-xs text-slate-400">
            Financial Management System
          </p>
        </div>

      </div>


      {/* =================================================
          RIGHT SIDE
      ================================================== */}

      <div className="flex items-center gap-2 sm:gap-4">

        {/* Notification */}

        <button
          type="button"
          className="
            relative
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            text-slate-500
            transition
            hover:bg-slate-100
            hover:text-indigo-600
          "
        >
          <FaBell />

          <span
            className="
              absolute
              right-2
              top-2
              h-2
              w-2
              rounded-full
              bg-red-500
              ring-2
              ring-white
            "
          />
        </button>


        {/* =================================================
            PROFILE DROPDOWN
        ================================================== */}

        <div className="relative">

          <button
            type="button"
            onClick={() =>
              setDropdownOpen((prev) => !prev)
            }
            className="
              flex
              items-center
              gap-2
              rounded-xl
              px-2
              py-1.5
              transition
              hover:bg-slate-100
            "
          >

            {/* User Image */}

            {userImage ? (
              <img
                src={userImage}
                alt={userName}
                className="
                  h-9
                  w-9
                  rounded-full
                  object-cover
                  ring-2
                  ring-indigo-100
                "
              />
            ) : (
              <FaUserCircle
                className="
                  text-[36px]
                  text-indigo-600
                "
              />
            )}

            {/* User Details */}

            <div className="hidden text-left sm:block">

              <p className="max-w-[120px] truncate text-sm font-semibold text-slate-800">
                {userName}
              </p>

              <p className="text-[11px] capitalize text-slate-400">
                {userRole}
              </p>

            </div>

            <FaChevronDown
              className={`
                hidden
                text-xs
                text-slate-400
                transition
                sm:block

                ${dropdownOpen ? "rotate-180" : ""}
              `}
            />

          </button>


          {/* =================================================
              DROPDOWN
          ================================================== */}

          {dropdownOpen && (
            <div
              className="
                absolute
                right-0
                top-14
                z-50
                w-64
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-2xl
              "
            >

              {/* User Header */}

              <div
                className="
                  border-b
                  border-slate-100
                  bg-slate-50
                  p-4
                "
              >

                <div className="flex items-center gap-3">

                  {userImage ? (
                    <img
                      src={userImage}
                      alt={userName}
                      className="
                        h-11
                        w-11
                        rounded-full
                        object-cover
                      "
                    />
                  ) : (
                    <FaUserCircle
                      className="
                        text-[44px]
                        text-indigo-600
                      "
                    />
                  )}

                  <div className="min-w-0">

                    <p className="truncate text-sm font-bold text-slate-800">
                      {userName}
                    </p>

                    <p className="mt-0.5 text-xs capitalize text-slate-500">
                      {userRole}
                    </p>

                    {/* Online Status */}

                    <div className="mt-1 flex items-center gap-1.5">

                      <span
                        className="
                          h-2
                          w-2
                          rounded-full
                          bg-green-500
                        "
                      />

                      <span className="text-[10px] font-medium text-green-600">
                        Online
                      </span>

                    </div>

                  </div>

                </div>

              </div>


              {/* Dropdown Links */}

              <div className="p-2">

                <Link
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    px-3
                    py-2.5
                    text-sm
                    font-medium
                    text-slate-700
                    transition
                    hover:bg-indigo-50
                    hover:text-indigo-600
                  "
                >
                  <FaUserCircle />
                  My Profile
                </Link>


                <Link
                  to="/settings"
                  onClick={() => setDropdownOpen(false)}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    px-3
                    py-2.5
                    text-sm
                    font-medium
                    text-slate-700
                    transition
                    hover:bg-indigo-50
                    hover:text-indigo-600
                  "
                >
                  ⚙️
                  Settings
                </Link>


                <button
                  type="button"
                  onClick={handleLogout}
                  className="
                    flex
                    w-full
                    items-center
                    gap-3
                    rounded-xl
                    px-3
                    py-2.5
                    text-sm
                    font-medium
                    text-red-600
                    transition
                    hover:bg-red-50
                  "
                >
                  <FaSignOutAlt />
                  Logout
                </button>

              </div>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default Topbar;