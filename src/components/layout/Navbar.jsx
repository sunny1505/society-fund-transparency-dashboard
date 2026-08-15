import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUser,
  FaUserCircle,
  FaChevronDown,
  FaTachometerAlt,
  FaCog,
  FaSignOutAlt,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";


// =====================================================
// NAVBAR
// =====================================================

function Navbar() {

  const navigate = useNavigate();

  const {
    user,
    isAuthenticated,
    logout,
  } = useAuth();


  // =====================================================
  // DROPDOWN STATE
  // =====================================================

  const [isProfileOpen, setIsProfileOpen] = useState(false);


  // =====================================================
  // PROFILE IMAGE
  // =====================================================

  const [profileImage, setProfileImage] = useState("");


  // =====================================================
  // DROPDOWN REF
  // =====================================================

  const dropdownRef = useRef(null);


  // =====================================================
  // USER ID
  // =====================================================

  const getUserId = () => {

    if (!user) {
      return "default-user";
    }

    return (
      user.id ||
      user.email ||
      user.mobile ||
      user.phone ||
      "default-user"
    );
  };


  // =====================================================
  // LOAD PROFILE IMAGE
  // =====================================================

  const loadProfileImage = () => {

    if (!user) {
      setProfileImage("");
      return;
    }

    const userId = getUserId();

    const savedImage = localStorage.getItem(
      `profileImage_${userId}`
    );

    setProfileImage(savedImage || "");
  };


  // =====================================================
  // LOAD IMAGE WHEN USER CHANGES
  // =====================================================

  useEffect(() => {

    loadProfileImage();

  }, [user]);


  // =====================================================
  // UPDATE IMAGE WHEN PROFILE PAGE CHANGES IT
  // =====================================================

  useEffect(() => {

    const handleProfileImageUpdate = () => {
      loadProfileImage();
    };

    window.addEventListener(
      "profileImageUpdated",
      handleProfileImageUpdate
    );

    window.addEventListener(
      "storage",
      handleProfileImageUpdate
    );

    return () => {

      window.removeEventListener(
        "profileImageUpdated",
        handleProfileImageUpdate
      );

      window.removeEventListener(
        "storage",
        handleProfileImageUpdate
      );

    };

  }, [user]);


  // =====================================================
  // CLOSE DROPDOWN WHEN CLICK OUTSIDE
  // =====================================================

  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }

    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };

  }, []);


  // =====================================================
  // USER INFORMATION
  // =====================================================

  const userName =
    user?.name ||
    user?.fullName ||
    user?.username ||
    "Customer";


  const userEmail =
    user?.email ||
    "Email not available";


  const userRole =
    user?.role ||
    "Customer";


  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = async () => {

    try {

      if (typeof logout === "function") {
        await logout();
      }

    } catch (error) {

      console.error(
        "Logout Error:",
        error
      );

    }

    setIsProfileOpen(false);

    navigate("/login");

  };


  // =====================================================
  // NOT LOGGED IN
  // =====================================================

  if (!isAuthenticated || !user) {

    return (

      <header className="sticky top-0 z-30 flex h-16 items-center justify-end border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6">

        <Link
          to="/login"
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <FaUser />

          Login
        </Link>

      </header>

    );
  }


  // =====================================================
  // NAVBAR
  // =====================================================

  return (

    <header className="sticky top-0 z-30 flex h-16 items-center justify-end border-b border-slate-200 bg-white px-3 shadow-sm sm:px-6">

      {/* =================================================
          PROFILE DROPDOWN
      ================================================= */}

      <div
        ref={dropdownRef}
        className="relative"
      >


        {/* =================================================
            PROFILE BUTTON
        ================================================= */}

        <button
          type="button"
          onClick={() =>
            setIsProfileOpen(
              (previous) => !previous
            )
          }
          className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition hover:bg-slate-100 sm:gap-3"
        >


          {/* PROFILE IMAGE */}

          {profileImage ? (

            <img
              src={profileImage}
              alt={userName}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-indigo-100"
            />

          ) : (

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 ring-2 ring-indigo-50">

              <FaUser />

            </div>

          )}


          {/* USER DETAILS - HIDE ON SMALL MOBILE */}

          <div className="hidden text-left sm:block">

            <p className="max-w-[150px] truncate text-sm font-semibold text-slate-800">
              {userName}
            </p>

            <div className="flex items-center gap-1">

              <span className="h-2 w-2 rounded-full bg-green-500"></span>

              <span className="text-[11px] text-green-600">
                Active
              </span>

            </div>

          </div>


          <FaChevronDown
            className={`hidden text-xs text-slate-400 transition-transform sm:block ${
              isProfileOpen
                ? "rotate-180"
                : ""
            }`}
          />

        </button>


        {/* =================================================
            DROPDOWN
        ================================================= */}

        {isProfileOpen && (

          <div
            className="
              absolute
              right-0
              top-[calc(100%+8px)]
              z-50
              w-[290px]
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-2xl
            "
          >


            {/* =================================================
                USER HEADER
            ================================================= */}

            <div className="border-b border-slate-100 bg-slate-50 p-4">

              <div className="flex items-center gap-3">


                {/* PROFILE IMAGE */}

                {profileImage ? (

                  <img
                    src={profileImage}
                    alt={userName}
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white shadow"
                  />

                ) : (

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">

                    <FaUser className="text-lg" />

                  </div>

                )}


                {/* USER INFORMATION */}

                <div className="min-w-0 flex-1">

                  <p className="truncate text-sm font-bold text-slate-900">
                    {userName}
                  </p>

                  <p className="truncate text-xs text-slate-500">
                    {userEmail}
                  </p>


                  <div className="mt-1 flex items-center gap-2">

                    <span className="flex items-center gap-1 text-[11px] font-medium text-green-600">

                      <span className="h-2 w-2 rounded-full bg-green-500"></span>

                      Active

                    </span>

                    <span className="text-slate-300">
                      |
                    </span>

                    <span className="text-[11px] font-medium capitalize text-indigo-600">
                      {userRole}
                    </span>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                ACCOUNT DETAILS
            ================================================= */}

            <div className="border-b border-slate-100 px-4 py-3">


              {/* ROLE */}

              <div className="flex items-center justify-between py-2">

                <div className="flex items-center gap-2">

                  <FaShieldAlt className="text-xs text-slate-400" />

                  <span className="text-xs text-slate-500">
                    Role
                  </span>

                </div>

                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-indigo-600">
                  {userRole}
                </span>

              </div>


              {/* STATUS */}

              <div className="flex items-center justify-between py-2">

                <div className="flex items-center gap-2">

                  <FaCheckCircle className="text-xs text-green-500" />

                  <span className="text-xs text-slate-500">
                    Account Status
                  </span>

                </div>

                <span className="text-xs font-semibold text-green-600">
                  Active
                </span>

              </div>

            </div>


            {/* =================================================
                MENU OPTIONS
            ================================================= */}

            <div className="p-2">


              {/* MY PROFILE */}

              <Link
                to="/profile"
                onClick={() =>
                  setIsProfileOpen(false)
                }
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
              >

                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">

                  <FaUser />

                </span>

                <span>
                  My Profile
                </span>

              </Link>


              {/* DASHBOARD */}

              <Link
                to="/dashboard"
                onClick={() =>
                  setIsProfileOpen(false)
                }
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
              >

                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">

                  <FaTachometerAlt />

                </span>

                <span>
                  Dashboard
                </span>

              </Link>


              {/* SETTINGS */}

              <Link
                to="/settings"
                onClick={() =>
                  setIsProfileOpen(false)
                }
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
              >

                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">

                  <FaCog />

                </span>

                <span>
                  Settings
                </span>

              </Link>


              {/* DIVIDER */}

              <div className="my-2 border-t border-slate-100"></div>


              {/* LOGOUT */}

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >

                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50">

                  <FaSignOutAlt />

                </span>

                <span>
                  Logout
                </span>

              </button>

            </div>


          </div>

        )}

      </div>

    </header>

  );
}

export default Navbar;