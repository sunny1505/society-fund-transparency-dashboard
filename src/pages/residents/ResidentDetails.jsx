import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  FaArrowLeft,
  FaEdit,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHome,
  FaUsers,
  FaRupeeSign,
  FaBriefcase,
  FaCalendarAlt,
  FaUser,
} from "react-icons/fa";

import { getResidentById } from "../../data/residentStore";

function ResidentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [resident, setResident] =
    useState(null);

  /*
  |--------------------------------------------------------------------------
  | Load Resident
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const data = getResidentById(id);

    setResident(data || null);
  }, [id]);

  /*
  |--------------------------------------------------------------------------
  | Not Found
  |--------------------------------------------------------------------------
  */

  if (!resident) {
    return (
      <div className="w-full">
        <div
          className="
            rounded-2xl
            border
            border-slate-100
            bg-white
            p-8
            text-center
            shadow-sm
            sm:p-12
          "
        >
          <div
            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-red-100
              text-xl
              text-red-600
            "
          >
            <FaUser />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-slate-800">
            Resident Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            This resident does not exist or has
            been deleted.
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/residents")
            }
            className="
              mt-6
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-blue-600
              px-5
              py-3
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            <FaArrowLeft />
            Back to Residents
          </button>
        </div>
      </div>
    );
  }

  const due = Number(resident.due || 0);

  return (
    <div className="w-full space-y-6 pb-8">
      {/* =========================================================
          HEADER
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
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                navigate("/residents")
              }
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
            </button>

            <div>
              <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                Resident Details
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Complete information for{" "}
                <span className="font-semibold text-slate-700">
                  {resident.name}
                </span>
                .
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate(
                `/residents/edit/${resident.id}`
              )
            }
            className="
              inline-flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-blue-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-blue-700
              sm:w-auto
            "
          >
            <FaEdit />
            Edit Resident
          </button>
        </div>
      </div>

      {/* =========================================================
          PROFILE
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
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div
            className="
              flex
              h-20
              w-20
              flex-shrink-0
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-blue-500
              to-indigo-600
              text-3xl
              font-bold
              text-white
              shadow-lg
            "
          >
            {resident.name
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <div className="flex-1">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  {resident.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Resident ID: #{resident.id}
                </p>
              </div>

              <span
                className={`
                  inline-flex
                  w-fit
                  rounded-full
                  px-4
                  py-2
                  text-xs
                  font-semibold
                  ${
                    resident.status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }
                `}
              >
                {resident.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          INFORMATION CARDS
      ========================================================== */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Personal Information */}

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-xl font-bold text-slate-800">
            Personal Information
          </h3>

          <div className="mt-6 space-y-5">
            {/* Mobile */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FaPhoneAlt />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500">
                  Mobile Number
                </p>

                <a
                  href={`tel:${resident.mobile}`}
                  className="mt-1 block break-all font-semibold text-slate-800 hover:text-blue-600"
                >
                  {resident.mobile}
                </a>
              </div>
            </div>

            {/* Email */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <FaEnvelope />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500">
                  Email Address
                </p>

                <a
                  href={`mailto:${resident.email}`}
                  className="mt-1 block break-all font-semibold text-slate-800 hover:text-blue-600"
                >
                  {resident.email}
                </a>
              </div>
            </div>

            {/* Occupation */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <FaBriefcase />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Occupation
                </p>

                <p className="mt-1 font-semibold text-slate-800">
                  {resident.occupation ||
                    "Not provided"}
                </p>
              </div>
            </div>

            {/* Address */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <FaMapMarkerAlt />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500">
                  Address
                </p>

                <p className="mt-1 break-words font-semibold text-slate-800">
                  {resident.address ||
                    "Not provided"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Society Information */}

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-xl font-bold text-slate-800">
            Society Information
          </h3>

          <div className="mt-6 space-y-5">
            {/* Flat */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <FaHome />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Flat Number
                </p>

                <p className="mt-1 font-semibold text-slate-800">
                  {resident.flat}
                </p>
              </div>
            </div>

            {/* Family */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <FaUsers />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Family Members
                </p>

                <p className="mt-1 font-semibold text-slate-800">
                  {resident.familyMembers}
                </p>
              </div>
            </div>

            {/* Joined */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <FaCalendarAlt />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Joined Date
                </p>

                <p className="mt-1 font-semibold text-slate-800">
                  {resident.joined ||
                    "Not available"}
                </p>
              </div>
            </div>

            {/* Due */}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <FaRupeeSign />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Outstanding Due
                </p>

                <p
                  className={`
                    mt-1
                    text-xl
                    font-bold
                    ${
                      due > 0
                        ? "text-red-600"
                        : "text-green-600"
                    }
                  `}
                >
                  ₹
                  {due.toLocaleString(
                    "en-IN"
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          SUMMARY
      ========================================================== */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Payment Status
          </p>

          <p
            className={`
              mt-2
              text-2xl
              font-bold
              ${
                resident.status === "Paid"
                  ? "text-green-600"
                  : "text-red-600"
              }
            `}
          >
            {resident.status}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Outstanding Due
          </p>

          <p className="mt-2 text-2xl font-bold text-red-600">
            ₹{due.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Family Members
          </p>

          <p className="mt-2 text-2xl font-bold text-blue-600">
            {resident.familyMembers}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Flat Number
          </p>

          <p className="mt-2 text-2xl font-bold text-indigo-600">
            {resident.flat}
          </p>
        </div>
      </div>

      {/* =========================================================
          QUICK ACTIONS
      ========================================================== */}

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <h3 className="text-xl font-bold text-slate-800">
          Quick Actions
        </h3>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() =>
              navigate(
                `/residents/edit/${resident.id}`
              )
            }
            className="
              rounded-xl
              bg-blue-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            Edit Resident
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="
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
            "
          >
            Print Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResidentDetails;