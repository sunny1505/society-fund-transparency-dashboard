import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaArrowLeft,
  FaUser,
  FaHome,
  FaPhone,
  FaEnvelope,
  FaBriefcase,
  FaUsers,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaSave,
  FaRedo,
} from "react-icons/fa";

import { addResident } from "../../data/residentStore";

function AddResident() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    flat: "",
    mobile: "",
    email: "",
    occupation: "",
    familyMembers: "",
    status: "Paid",
    due: "0",
    address: "",
  });

  const [errors, setErrors] = useState({});

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  /*
  |--------------------------------------------------------------------------
  | Input Change
  |--------------------------------------------------------------------------
  */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | Validation
  |--------------------------------------------------------------------------
  */

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Resident name is required.";
    }

    if (!formData.flat.trim()) {
      newErrors.flat = "Flat number is required.";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile =
        "Mobile number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile =
        "Please enter a valid 10 digit mobile number.";
    }

    if (!formData.email.trim()) {
      newErrors.email =
        "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    if (!formData.occupation.trim()) {
      newErrors.occupation =
        "Occupation is required.";
    }

    if (!formData.familyMembers) {
      newErrors.familyMembers =
        "Family members count is required.";
    } else if (
      Number(formData.familyMembers) < 1
    ) {
      newErrors.familyMembers =
        "Family members must be at least 1.";
    }

    if (formData.due === "") {
      newErrors.due =
        "Due amount is required.";
    } else if (Number(formData.due) < 0) {
      newErrors.due =
        "Due amount cannot be negative.";
    }

    if (!formData.address.trim()) {
      newErrors.address =
        "Address is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /*
  |--------------------------------------------------------------------------
  | Submit
  |--------------------------------------------------------------------------
  */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const newResident = addResident({
      ...formData,
      name: formData.name.trim(),
      flat: formData.flat.trim().toUpperCase(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim().toLowerCase(),
      occupation: formData.occupation.trim(),
      address: formData.address.trim(),
      familyMembers: Number(
        formData.familyMembers
      ),
      due: Number(formData.due),
    });

    /*
    |--------------------------------------------------------------------------
    | Tell ResidentTable / ResidentList that data changed
    |--------------------------------------------------------------------------
    */

    window.dispatchEvent(
      new Event("residentDataChanged")
    );

    setIsSubmitting(false);

    if (newResident) {
      alert("Resident added successfully!");

      navigate("/residents");
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Reset
  |--------------------------------------------------------------------------
  */

  const handleReset = () => {
    setFormData({
      name: "",
      flat: "",
      mobile: "",
      email: "",
      occupation: "",
      familyMembers: "",
      status: "Paid",
      due: "0",
      address: "",
    });

    setErrors({});
  };

  /*
  |--------------------------------------------------------------------------
  | Field Class
  |--------------------------------------------------------------------------
  */

  const inputClass = (field) => `
    w-full
    h-12
    rounded-xl
    border
    ${
      errors[field]
        ? "border-red-400 bg-red-50"
        : "border-slate-200 bg-slate-50"
    }
    pl-11
    pr-4
    text-sm
    text-slate-700
    outline-none
    transition
    focus:bg-white
    focus:border-blue-500
    focus:ring-4
    focus:ring-blue-100
  `;

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

  return (
    <div className="w-full space-y-6 pb-8">
      {/* =========================================================
          PAGE HEADER
      ========================================================== */}

      <div
        className="
          rounded-2xl
          border
          border-slate-100
          bg-white
          p-5
          shadow-sm
          sm:p-6
        "
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            to="/residents"
            className="
              flex
              h-11
              w-11
              flex-shrink-0
              items-center
              justify-center
              rounded-xl
              bg-slate-100
              text-slate-600
              transition
              hover:bg-blue-600
              hover:text-white
            "
          >
            <FaArrowLeft />
          </Link>

          <div>
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Add Resident
            </h1>

            <p className="mt-1 text-sm text-slate-500 sm:text-base">
              Add a new resident to your society.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================
          FORM
      ========================================================== */}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-100
          bg-white
          shadow-sm
        "
      >
        {/* Form Header */}

        <div className="border-b border-slate-100 px-5 py-5 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-slate-800">
            Resident Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            All fields marked with * are required.
          </p>
        </div>

        {/* Form Body */}

        <div className="p-5 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {/* Name */}

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Resident Name{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaUser
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter resident full name"
                  className={inputClass("name")}
                />
              </div>

              {errors.name && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Flat */}

            <div>
              <label
                htmlFor="flat"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Flat Number{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaHome
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="flat"
                  name="flat"
                  type="text"
                  value={formData.flat}
                  onChange={handleChange}
                  placeholder="Example: A-101"
                  className={`${inputClass(
                    "flat"
                  )} uppercase`}
                />
              </div>

              {errors.flat && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.flat}
                </p>
              )}
            </div>

            {/* Mobile */}

            <div>
              <label
                htmlFor="mobile"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Mobile Number{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaPhone
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength="10"
                  value={formData.mobile}
                  onChange={(e) => {
                    const value =
                      e.target.value.replace(
                        /\D/g,
                        ""
                      );

                    handleChange({
                      target: {
                        name: "mobile",
                        value,
                      },
                    });
                  }}
                  placeholder="Enter 10 digit mobile number"
                  className={inputClass("mobile")}
                />
              </div>

              {errors.mobile && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.mobile}
                </p>
              )}
            </div>

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email Address{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaEnvelope
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  className={inputClass("email")}
                />
              </div>

              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Occupation */}

            <div>
              <label
                htmlFor="occupation"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Occupation{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaBriefcase
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="occupation"
                  name="occupation"
                  type="text"
                  value={formData.occupation}
                  onChange={handleChange}
                  placeholder="Example: Software Engineer"
                  className={inputClass(
                    "occupation"
                  )}
                />
              </div>

              {errors.occupation && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.occupation}
                </p>
              )}
            </div>

            {/* Family Members */}

            <div>
              <label
                htmlFor="familyMembers"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Family Members{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaUsers
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="familyMembers"
                  name="familyMembers"
                  type="number"
                  min="1"
                  value={formData.familyMembers}
                  onChange={handleChange}
                  placeholder="Example: 4"
                  className={inputClass(
                    "familyMembers"
                  )}
                />
              </div>

              {errors.familyMembers && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.familyMembers}
                </p>
              )}
            </div>

            {/* Status */}

            <div>
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Maintenance Status{" "}
                <span className="text-red-500">*</span>
              </label>

              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="
                  h-12
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  text-sm
                  text-slate-700
                  outline-none
                  transition
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-blue-100
                "
              >
                <option value="Paid">
                  Paid
                </option>

                <option value="Pending">
                  Pending
                </option>
              </select>
            </div>

            {/* Due */}

            <div>
              <label
                htmlFor="due"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Due Amount{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaMoneyBillWave
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  id="due"
                  name="due"
                  type="number"
                  min="0"
                  value={formData.due}
                  onChange={handleChange}
                  placeholder="Enter due amount"
                  className={inputClass("due")}
                />
              </div>

              {errors.due && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.due}
                </p>
              )}
            </div>

            {/* Address */}

            <div className="lg:col-span-2">
              <label
                htmlFor="address"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Complete Address{" "}
                <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <FaMapMarkerAlt
                  className="
                    absolute
                    left-4
                    top-4
                    text-slate-400
                  "
                />

                <textarea
                  id="address"
                  name="address"
                  rows="4"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete residential address"
                  className={`
                    w-full
                    resize-none
                    rounded-xl
                    border
                    ${
                      errors.address
                        ? "border-red-400 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                    }
                    py-3
                    pl-11
                    pr-4
                    text-sm
                    text-slate-700
                    outline-none
                    transition
                    focus:border-blue-500
                    focus:bg-white
                    focus:ring-4
                    focus:ring-blue-100
                  `}
                />
              </div>

              {errors.address && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.address}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* =========================================================
            FOOTER
        ========================================================== */}

        <div
          className="
            flex
            flex-col-reverse
            gap-3
            border-t
            border-slate-100
            bg-slate-50
            px-5
            py-5
            sm:flex-row
            sm:justify-end
            sm:px-6
            lg:px-8
          "
        >
          <button
            type="button"
            onClick={handleReset}
            className="
              inline-flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-200
              bg-white
              px-5
              py-3
              text-sm
              font-semibold
              text-slate-700
              transition
              hover:bg-slate-100
              sm:w-auto
            "
          >
            <FaRedo />
            Reset
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="
              inline-flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              px-6
              py-3
              text-sm
              font-semibold
              text-white
              shadow-lg
              shadow-blue-500/20
              transition
              hover:-translate-y-0.5
              hover:shadow-xl
              disabled:cursor-not-allowed
              disabled:opacity-60
              sm:w-auto
            "
          >
            <FaSave />

            {isSubmitting
              ? "Saving..."
              : "Save Resident"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddResident;