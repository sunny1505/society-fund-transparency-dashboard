import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaShieldAlt,
  FaCamera,
  FaTrash,
  FaCheckCircle,
  FaSignInAlt,
  FaUserCircle,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";


// =====================================================
// PROFILE PAGE
// =====================================================

function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const {
    user,
    isAuthenticated,
  } = useAuth();


  // =====================================================
  // PROFILE IMAGE
  // =====================================================

  const [profileImage, setProfileImage] = useState("");


  // =====================================================
  // LOAD SAVED PROFILE IMAGE
  // =====================================================

  useEffect(() => {

    if (!user) {
      setProfileImage("");
      return;
    }

    const userId =
      user.id ||
      user.email ||
      user.mobile ||
      user.phone ||
      "default-user";

    const savedImage = localStorage.getItem(
      `profileImage_${userId}`
    );

    if (savedImage) {
      setProfileImage(savedImage);
    } else {
      setProfileImage("");
    }

  }, [user]);


  // =====================================================
  // USER DETAILS
  // =====================================================

  const userName =
    user?.name ||
    user?.fullName ||
    user?.username ||
    "Customer";

  const userEmail =
    user?.email ||
    "Email not available";

  const userMobile =
    user?.mobile ||
    user?.phone ||
    "Mobile not available";

  const userRole =
    user?.role ||
    "Customer";


  // =====================================================
  // PROFILE IMAGE UPLOAD
  // =====================================================

  const handleImageUpload = (event) => {

    const file = event.target.files?.[0];

    if (!file || !user) {
      return;
    }


    // -------------------------------------------------
    // Allow only image files
    // -------------------------------------------------

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }


    // -------------------------------------------------
    // Maximum 2MB
    // -------------------------------------------------

    if (file.size > 2 * 1024 * 1024) {
      alert("Profile image must be less than 2MB.");
      return;
    }


    const reader = new FileReader();


    reader.onload = () => {

      const imageData = reader.result;

      const userId =
        user.id ||
        user.email ||
        user.mobile ||
        user.phone ||
        "default-user";


      // -------------------------------------------------
      // Save image in localStorage
      // -------------------------------------------------

      localStorage.setItem(
        `profileImage_${userId}`,
        imageData
      );


      // -------------------------------------------------
      // Update UI immediately
      // -------------------------------------------------

      setProfileImage(imageData);

    };


    reader.readAsDataURL(file);


    // Reset input so same image can be selected again
    event.target.value = "";
  };


  // =====================================================
  // REMOVE PROFILE IMAGE
  // =====================================================

  const handleRemoveImage = () => {

    if (!user) {
      return;
    }

    const userId =
      user.id ||
      user.email ||
      user.mobile ||
      user.phone ||
      "default-user";


    const confirmRemove = window.confirm(
      "Are you sure you want to remove your profile photo?"
    );


    if (!confirmRemove) {
      return;
    }


    localStorage.removeItem(
      `profileImage_${userId}`
    );

    setProfileImage("");
  };


  // =====================================================
  // NOT LOGGED IN
  // =====================================================

  if (!isAuthenticated || !user) {

    return (
      <div className="min-h-[calc(100vh-80px)] bg-slate-50 p-4 sm:p-6 lg:p-8">

        <div className="mx-auto flex min-h-[500px] max-w-5xl items-center justify-center">

          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-lg sm:p-8">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">

              <FaUserCircle className="text-5xl text-slate-400" />

            </div>


            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              No User Logged In
            </h1>


            <p className="mt-2 text-sm leading-6 text-slate-500">
              Please login to view your profile and manage
              your profile information.
            </p>


            <Link
              to="/login"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700"
            >
              <FaSignInAlt />
              Go to Login
            </Link>

          </div>

        </div>

      </div>
    );
  }


  // =====================================================
  // PROFILE PAGE
  // =====================================================

  return (

    <div className="min-h-[calc(100vh-80px)] bg-slate-50 p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-6xl">


        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <div className="mb-6">

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your account information and profile photo.
          </p>

        </div>


        {/* =================================================
            PROFILE MAIN CARD
        ================================================= */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">


          {/* =================================================
              PROFILE PHOTO CARD
          ================================================= */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="text-center">


              {/* Profile Image */}

              <div className="relative mx-auto h-32 w-32">

                {profileImage ? (

                  <img
                    src={profileImage}
                    alt={userName}
                    className="h-32 w-32 rounded-full object-cover ring-4 ring-indigo-50"
                  />

                ) : (

                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-indigo-100 ring-4 ring-indigo-50">

                    <FaUser className="text-5xl text-indigo-500" />

                  </div>

                )}


                {/* Camera Button */}

                <button
                  type="button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-indigo-600 text-white shadow-md transition hover:bg-indigo-700"
                  title="Upload profile photo"
                >
                  <FaCamera />
                </button>


                {/* Hidden File Input */}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

              </div>


              {/* User Name */}

              <h2 className="mt-5 text-xl font-bold text-slate-900">
                {userName}
              </h2>


              {/* Role */}

              <p className="mt-1 text-sm capitalize text-slate-500">
                {userRole}
              </p>


              {/* Online Status */}

              <div className="mt-4 flex items-center justify-center gap-2">

                <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>

                <span className="text-sm font-medium text-green-600">
                  Active
                </span>

              </div>


              {/* Upload / Remove Buttons */}

              <div className="mt-6 flex flex-col gap-2 sm:flex-row lg:flex-col">

                <button
                  type="button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  <FaCamera />
                  {profileImage
                    ? "Change Photo"
                    : "Upload Photo"}
                </button>


                {profileImage && (

                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    <FaTrash />
                    Remove
                  </button>

                )}

              </div>


              <p className="mt-4 text-xs leading-5 text-slate-400">
                JPG, PNG or WEBP. Maximum file size: 2MB.
              </p>

            </div>

          </div>


          {/* =================================================
              ACCOUNT INFORMATION
          ================================================= */}

          <div className="lg:col-span-2">

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">


              {/* Card Header */}

              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">

                    <FaUser />

                  </div>

                  <div>

                    <h2 className="text-lg font-bold text-slate-900">
                      Account Information
                    </h2>

                    <p className="text-xs text-slate-500">
                      Your registered account details
                    </p>

                  </div>

                </div>

              </div>


              {/* Account Details */}

              <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">


                {/* Name */}

                <div className="rounded-xl bg-slate-50 p-4">

                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">

                    <FaUser />

                    Name

                  </div>

                  <p className="break-words text-sm font-semibold text-slate-800">
                    {userName}
                  </p>

                </div>


                {/* Email */}

                <div className="rounded-xl bg-slate-50 p-4">

                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">

                    <FaEnvelope />

                    Email

                  </div>

                  <p className="break-all text-sm font-semibold text-slate-800">
                    {userEmail}
                  </p>

                </div>


                {/* Mobile */}

                <div className="rounded-xl bg-slate-50 p-4">

                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">

                    <FaPhone />

                    Mobile

                  </div>

                  <p className="text-sm font-semibold text-slate-800">
                    {userMobile}
                  </p>

                </div>


                {/* Role */}

                <div className="rounded-xl bg-slate-50 p-4">

                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">

                    <FaShieldAlt />

                    Role

                  </div>

                  <p className="text-sm font-semibold capitalize text-slate-800">
                    {userRole}
                  </p>

                </div>


                {/* Account Status */}

                <div className="rounded-xl bg-green-50 p-4 sm:col-span-2">

                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-green-600">

                    <FaCheckCircle />

                    Account Status

                  </div>

                  <div className="flex items-center gap-2">

                    <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>

                    <p className="text-sm font-semibold text-green-700">
                      Active
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                PROFILE PHOTO INFORMATION
            ================================================= */}

            <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">

              <div className="flex gap-3">

                <FaCamera className="mt-1 shrink-0 text-indigo-600" />

                <div>

                  <h3 className="text-sm font-bold text-indigo-900">
                    Profile Photo
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-indigo-700">
                    Upload your personal profile photo using
                    the camera button above. Your selected photo
                    is saved for this account and will remain
                    available after refreshing the page.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Profile;