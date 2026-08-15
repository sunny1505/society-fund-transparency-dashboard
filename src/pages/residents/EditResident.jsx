import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  FaArrowLeft,
  FaUser,
  FaHome,
  FaPhone,
  FaEnvelope,
  FaMoneyBillWave,
  FaSave,
  FaTimes,
  FaBriefcase,
  FaUsers,
  FaMapMarkerAlt,
} from "react-icons/fa";

import {
  getResidentById,
  updateResident,
} from "../../data/residents";

function EditResident() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [residentFound, setResidentFound] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    flat: "",
    mobile: "",
    email: "",
    occupation: "",
    familyMembers: "",
    status: "Paid",
    due: "",
    address: "",
  });

  const [errors, setErrors] = useState({});

  /*
  ========================================
  LOAD SELECTED RESIDENT
  ========================================
  */

  useEffect(() => {
    const resident = getResidentById(id);

    if (!resident) {
      setResidentFound(false);
      setLoading(false);
      return;
    }

    setFormData({
      name: resident.name || "",
      flat: resident.flat || "",
      mobile: resident.mobile || "",
      email: resident.email || "",
      occupation: resident.occupation || "",
      familyMembers: resident.familyMembers || "",
      status: resident.status || "Paid",
      due: resident.due ?? "",
      address: resident.address || "",
    });

    setResidentFound(true);
    setLoading(false);
  }, [id]);

  /*
  ========================================
  HANDLE INPUT
  ========================================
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
  ========================================
  VALIDATION
  ========================================
  */

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name =
        "Resident name is required.";
    }

    if (!formData.flat.trim()) {
      newErrors.flat =
        "Flat number is required.";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile =
        "Mobile number is required.";
    } else if (
      !/^[6-9][0-9]{9}$/.test(
        formData.mobile
      )
    ) {
      newErrors.mobile =
        "Enter a valid 10 digit mobile number.";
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
        "Enter a valid email address.";
    }

    if (!formData.occupation.trim()) {
      newErrors.occupation =
        "Occupation is required.";
    }

    if (
      formData.familyMembers === "" ||
      Number(formData.familyMembers) < 1
    ) {
      newErrors.familyMembers =
        "Family members is required.";
    }

    if (
      formData.due === "" ||
      Number(formData.due) < 0
    ) {
      newErrors.due =
        "Please enter a valid due amount.";
    }

    if (!formData.address.trim()) {
      newErrors.address =
        "Address is required.";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  /*
  ========================================
  UPDATE RESIDENT
  ========================================
  */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const updatedResident = updateResident(
      id,
      {
        ...formData,
        name: formData.name.trim(),
        flat: formData.flat
          .trim()
          .toUpperCase(),
        mobile: formData.mobile.trim(),
        email: formData.email.trim(),
        occupation:
          formData.occupation.trim(),
        address:
          formData.address.trim(),
        familyMembers: Number(
          formData.familyMembers
        ),
        due: Number(formData.due),
      }
    );

    if (!updatedResident) {
      alert("Resident could not be updated.");
      return;
    }

    alert(
      "Resident details updated successfully!"
    );

    navigate("/residents");
  };

  /*
  ========================================
  CANCEL
  ========================================
  */

  const handleCancel = () => {
    navigate("/residents");
  };

  /*
  ========================================
  LOADING
  ========================================
  */

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

          <p className="mt-4 text-sm text-slate-500">
            Loading resident...
          </p>
        </div>
      </div>
    );
  }

  /*
  ========================================
  RESIDENT NOT FOUND
  ========================================
  */

  if (!residentFound) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm sm:p-12">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl text-red-600">
          <FaUser />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-slate-800">
          Resident Not Found
        </h2>

        <p className="mt-2 text-slate-500">
          The resident you are trying to edit
          does not exist.
        </p>

        <Link
          to="/residents"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <FaArrowLeft />
          Back to Residents
        </Link>

      </div>
    );
  }

  /*
  ========================================
  PAGE
  ========================================
  */

  return (
    <div className="space-y-6">

      {/* ================= HEADER ================= */}

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6 lg:p-7">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">

            <Link
              to="/residents"
              title="Back to Residents"
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-blue-600 hover:text-white"
            >
              <FaArrowLeft />
            </Link>

            <div>
              <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                Edit Resident
              </h1>

              <p className="mt-1 text-sm text-slate-500 sm:text-base">
                Update resident information and save
                your changes.
              </p>
            </div>

          </div>

          <div className="self-start rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 sm:self-auto">
            Resident ID: #{id}
          </div>

        </div>

      </div>

      {/* ================= FORM ================= */}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
      >

        {/* Form Header */}

        <div className="border-b border-slate-100 px-5 py-5 sm:px-6 lg:px-8">

          <h2 className="text-xl font-bold text-slate-800">
            Resident Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Edit the resident details below.
          </p>

        </div>

        {/* Form Body */}

        <div className="p-5 sm:p-6 lg:p-8">

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">

            {/* NAME */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Resident Name
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter resident name"
                  className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.name
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.name && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.name}
                </p>
              )}
            </div>

            {/* FLAT */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Flat Number
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaHome className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  name="flat"
                  value={formData.flat}
                  onChange={handleChange}
                  placeholder="Example: A-101"
                  className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 uppercase outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.flat
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.flat && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.flat}
                </p>
              )}
            </div>

            {/* MOBILE */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Mobile Number
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="tel"
                  name="mobile"
                  inputMode="numeric"
                  maxLength={10}
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter 10 digit mobile number"
                  className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.mobile
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.mobile && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.mobile}
                </p>
              )}
            </div>

            {/* EMAIL */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.email
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* OCCUPATION */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Occupation
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  placeholder="Example: Software Engineer"
                  className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.occupation
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.occupation && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.occupation}
                </p>
              )}
            </div>

            {/* FAMILY MEMBERS */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Family Members
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="number"
                  name="familyMembers"
                  min={1}
                  value={formData.familyMembers}
                  onChange={handleChange}
                  placeholder="Example: 4"
                  className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.familyMembers
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.familyMembers && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.familyMembers}
                </p>
              )}
            </div>

            {/* STATUS */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Payment Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                <option value="Paid">
                  Paid
                </option>

                <option value="Pending">
                  Pending
                </option>
              </select>
            </div>

            {/* DUE */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Due Amount
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaMoneyBillWave className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="number"
                  name="due"
                  min={0}
                  value={formData.due}
                  onChange={handleChange}
                  placeholder="Enter due amount"
                  className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.due
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.due && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.due}
                </p>
              )}
            </div>

            {/* ADDRESS */}

            <div className="md:col-span-2">

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Complete Address
                <span className="ml-1 text-red-500">
                  *
                </span>
              </label>

              <div className="relative">

                <FaMapMarkerAlt className="absolute left-4 top-4 text-slate-400" />

                <textarea
                  name="address"
                  rows={4}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete resident address"
                  className={`w-full resize-none rounded-xl border bg-slate-50 py-3 pl-11 pr-4 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-100 ${
                    errors.address
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-200 focus:border-blue-500"
                  }`}
                />

              </div>

              {errors.address && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.address}
                </p>
              )}

            </div>

          </div>

          {/* Preview */}

          <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
                {formData.name
                  ? formData.name
                      .charAt(0)
                      .toUpperCase()
                  : "R"}
              </div>

              <div className="min-w-0">

                <h3 className="truncate font-bold text-slate-800">
                  {formData.name ||
                    "Resident Name"}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {formData.flat ||
                    "Flat Number"}{" "}
                  • Resident ID #{id}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= FOOTER ================= */}

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-5 py-5 sm:flex-row sm:justify-end sm:px-6 lg:px-8">

          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-auto"
          >
            <FaTimes />
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
          >
            <FaSave />
            Update Resident
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditResident;