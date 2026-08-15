import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaEye,
  FaEdit,
  FaTrash,
  FaUsers,
} from "react-icons/fa";

import {
  getResidents,
  deleteResident,
} from "../../data/residentStorage";

function ResidentTable({ search = "" }) {
  const [residents, setResidents] = useState([]);

  /**
   * Load residents
   */
  const loadResidents = () => {
    const data = getResidents();
    setResidents(data);
  };

  /**
   * Initial load
   */
  useEffect(() => {
    loadResidents();
  }, []);

  /**
   * Listen for Add / Edit / Delete
   */
  useEffect(() => {
    const handleResidentsUpdated = () => {
      loadResidents();
    };

    window.addEventListener(
      "residentsUpdated",
      handleResidentsUpdated
    );

    return () => {
      window.removeEventListener(
        "residentsUpdated",
        handleResidentsUpdated
      );
    };
  }, []);

  /**
   * Search
   */
  const filteredResidents = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) {
      return residents;
    }

    return residents.filter((resident) => {
      return (
        String(resident.name || "")
          .toLowerCase()
          .includes(searchValue) ||
        String(resident.flat || "")
          .toLowerCase()
          .includes(searchValue) ||
        String(resident.mobile || "")
          .toLowerCase()
          .includes(searchValue) ||
        String(resident.email || "")
          .toLowerCase()
          .includes(searchValue)
      );
    });
  }, [residents, search]);

  /**
   * Delete resident
   */
  const handleDelete = (id) => {
    const resident = residents.find(
      (item) => Number(item.id) === Number(id)
    );

    if (!resident) {
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${resident.name}?`
    );

    if (!confirmDelete) {
      return;
    }

    deleteResident(id);

    loadResidents();
  };

  /**
   * Format amount
   */
  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

  /**
   * Status
   */
  const getStatus = (resident) => {
    return (
      resident.status ||
      resident.maintenanceStatus ||
      "Pending"
    );
  };

  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border
        border-slate-100
        bg-white
        shadow-sm
      "
    >

      {/* =================================
          TABLE HEADER
      ================================== */}

      <div
        className="
          flex
          flex-col
          gap-1
          border-b
          border-slate-100
          px-4
          py-4
          sm:flex-row
          sm:items-center
          sm:justify-between
          sm:px-6
        "
      >
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Resident List
          </h2>

          <p className="text-xs text-slate-500 sm:text-sm">
            View and manage all society residents.
          </p>
        </div>

        <div className="text-sm text-slate-500">
          <span className="font-semibold text-slate-700">
            {filteredResidents.length}
          </span>{" "}
          Residents
        </div>
      </div>

      {/* =================================
          TABLE
      ================================== */}

      <div className="w-full overflow-x-auto">

        <table className="w-full min-w-[1000px] border-collapse">

          {/* HEAD */}

          <thead>
            <tr className="bg-slate-50">

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">
                Resident
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">
                Flat No.
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">
                Mobile
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-600">
                Email
              </th>

              <th className="px-5 py-3 text-center text-xs font-semibold text-slate-600">
                Status
              </th>

              <th className="px-5 py-3 text-center text-xs font-semibold text-slate-600">
                Due
              </th>

              <th className="px-5 py-3 text-center text-xs font-semibold text-slate-600">
                Action
              </th>

            </tr>
          </thead>

          {/* BODY */}

          <tbody>

            {filteredResidents.map((resident) => {

              const status = getStatus(resident);

              const isPaid =
                String(status).toLowerCase() === "paid";

              return (
                <tr
                  key={resident.id}
                  className="
                    border-t
                    border-slate-100
                    transition
                    hover:bg-slate-50
                  "
                >

                  {/* Resident */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div
                        className="
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-blue-100
                          text-sm
                          font-bold
                          text-blue-600
                        "
                      >
                        {String(
                          resident.name || "R"
                        )
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">

                        <h4 className="truncate text-sm font-semibold text-slate-800">
                          {resident.name}
                        </h4>

                        <p className="text-xs text-slate-400">
                          Resident ID: #{resident.id}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Flat */}

                  <td className="px-5 py-4">

                    <span
                      className="
                        rounded-lg
                        bg-slate-100
                        px-3
                        py-1.5
                        text-xs
                        font-semibold
                        text-slate-700
                      "
                    >
                      {resident.flat || "-"}
                    </span>

                  </td>

                  {/* Mobile */}

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {resident.mobile || "-"}
                  </td>

                  {/* Email */}

                  <td className="px-5 py-4">

                    {resident.email ? (
                      <a
                        href={`mailto:${resident.email}`}
                        className="
                          text-sm
                          font-medium
                          text-blue-600
                          hover:underline
                        "
                      >
                        {resident.email}
                      </a>
                    ) : (
                      <span className="text-sm text-slate-400">
                        -
                      </span>
                    )}

                  </td>

                  {/* Status */}

                  <td className="px-5 py-4 text-center">

                    <span
                      className={`
                        inline-flex
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-semibold
                        ${
                          isPaid
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }
                      `}
                    >
                      {isPaid ? "Paid" : "Pending"}
                    </span>

                  </td>

                  {/* Due */}

                  <td className="px-5 py-4 text-center">

                    <span
                      className={`
                        text-sm
                        font-semibold
                        ${
                          Number(resident.due || 0) > 0
                            ? "text-red-600"
                            : "text-green-600"
                        }
                      `}
                    >
                      ₹
                      {formatAmount(
                        resident.due
                      )}
                    </span>

                  </td>

                  {/* Actions */}

                  <td className="px-5 py-4">

                    <div className="flex items-center justify-center gap-2">

                      {/* VIEW */}

                      <Link
                        to={`/residents/${resident.id}`}
                        title="View Resident"
                        className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-lg
                          bg-blue-100
                          text-blue-600
                          transition
                          hover:bg-blue-600
                          hover:text-white
                        "
                      >
                        <FaEye className="text-xs" />
                      </Link>

                      {/* EDIT */}

                      <Link
                        to={`/residents/edit/${resident.id}`}
                        title="Edit Resident"
                        className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-lg
                          bg-yellow-100
                          text-yellow-600
                          transition
                          hover:bg-yellow-500
                          hover:text-white
                        "
                      >
                        <FaEdit className="text-xs" />
                      </Link>

                      {/* DELETE */}

                      <button
                        type="button"
                        title="Delete Resident"
                        onClick={() =>
                          handleDelete(resident.id)
                        }
                        className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-lg
                          bg-red-100
                          text-red-600
                          transition
                          hover:bg-red-600
                          hover:text-white
                        "
                      >
                        <FaTrash className="text-xs" />
                      </button>

                    </div>

                  </td>

                </tr>
              );
            })}

            {/* EMPTY */}

            {filteredResidents.length === 0 && (
              <tr>

                <td
                  colSpan="7"
                  className="px-5 py-16 text-center"
                >

                  <div className="flex flex-col items-center">

                    <div
                      className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-full
                        bg-slate-100
                        text-slate-400
                      "
                    >
                      <FaUsers />
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-slate-700">
                      No Residents Found
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {search
                        ? "No resident matches your search."
                        : "Add your first resident to get started."}
                    </p>

                  </div>

                </td>

              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* =================================
          FOOTER
      ================================== */}

      <div
        className="
          flex
          flex-col
          gap-1
          border-t
          border-slate-100
          bg-slate-50
          px-4
          py-3
          sm:flex-row
          sm:items-center
          sm:justify-between
          sm:px-6
        "
      >

        <p className="text-xs text-slate-500 sm:text-sm">

          Showing{" "}
          <span className="font-semibold text-slate-700">
            {filteredResidents.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-700">
            {residents.length}
          </span>{" "}
          residents

        </p>

        <p className="text-xs text-slate-400">
          Scroll horizontally on smaller screens
        </p>

      </div>

    </div>
  );
}

export default ResidentTable;