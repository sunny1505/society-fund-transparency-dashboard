import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import {
  getResidents,
  deleteResident,
} from "../../data/residents";

function ResidentTable({ search = "" }) {

  const [residents, setResidents] = useState(() =>
    getResidents()
  );

  const filteredResidents = useMemo(() => {

    const searchValue = search.toLowerCase().trim();

    if (!searchValue) {
      return residents;
    }

    return residents.filter((resident) =>
      resident.name
        .toLowerCase()
        .includes(searchValue) ||

      resident.flat
        .toLowerCase()
        .includes(searchValue) ||

      resident.mobile
        .toLowerCase()
        .includes(searchValue) ||

      resident.email
        .toLowerCase()
        .includes(searchValue)
    );

  }, [residents, search]);

  const handleDelete = (id, name) => {

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (!confirmDelete) {
      return;
    }

    const updatedResidents = deleteResident(id);

    setResidents(updatedResidents);
  };

  return (

    <div className="w-full">

      {/* Desktop Table */}
      <div className="
        hidden
        lg:block
        overflow-x-auto
        rounded-xl
        border
        border-slate-100
      ">

        <table className="w-full min-w-[1000px]">

          <thead className="bg-slate-50">

            <tr>

              <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                Resident
              </th>

              <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                Flat No.
              </th>

              <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                Mobile
              </th>

              <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                Email
              </th>

              <th className="px-5 py-4 text-center text-sm font-semibold text-slate-600">
                Status
              </th>

              <th className="px-5 py-4 text-center text-sm font-semibold text-slate-600">
                Due
              </th>

              <th className="px-5 py-4 text-center text-sm font-semibold text-slate-600">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredResidents.map((resident) => (

              <tr
                key={resident.id}
                className="
                  border-t
                  border-slate-100
                  hover:bg-slate-50
                  transition
                "
              >

                {/* Resident */}
                <td className="px-5 py-4">

                  <div className="flex items-center gap-3">

                    <div className="
                      w-11
                      h-11
                      shrink-0
                      rounded-full
                      bg-blue-100
                      text-blue-600
                      flex
                      items-center
                      justify-center
                      font-bold
                    ">
                      {resident.name.charAt(0).toUpperCase()}
                    </div>

                    <div>

                      <h4 className="
                        font-semibold
                        text-slate-800
                      ">
                        {resident.name}
                      </h4>

                      <p className="
                        text-xs
                        text-slate-500
                        mt-1
                      ">
                        Resident ID: {resident.id}
                      </p>

                    </div>

                  </div>

                </td>

                {/* Flat */}
                <td className="
                  px-5
                  py-4
                  font-medium
                  text-slate-700
                ">
                  {resident.flat}
                </td>

                {/* Mobile */}
                <td className="
                  px-5
                  py-4
                  text-slate-600
                ">
                  {resident.mobile}
                </td>

                {/* Email */}
                <td className="
                  px-5
                  py-4
                  text-blue-600
                ">
                  {resident.email}
                </td>

                {/* Status */}
                <td className="px-5 py-4 text-center">

                  <span
                    className={`
                      inline-flex
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      font-semibold
                      ${
                        resident.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }
                    `}
                  >
                    {resident.status}
                  </span>

                </td>

                {/* Due */}
                <td className="
                  px-5
                  py-4
                  text-center
                  font-semibold
                  text-slate-700
                ">
                  ₹{Number(resident.due).toLocaleString("en-IN")}
                </td>

                {/* Actions */}
                <td className="px-5 py-4">

                  <div className="
                    flex
                    items-center
                    justify-center
                    gap-2
                  ">

                    {/* View */}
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
                        hover:bg-blue-600
                        hover:text-white
                        transition
                      "
                    >
                      <FaEye />
                    </Link>

                    {/* Edit */}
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
                        hover:bg-yellow-500
                        hover:text-white
                        transition
                      "
                    >
                      <FaEdit />
                    </Link>

                    {/* Delete */}
                    <button
                      type="button"
                      title="Delete Resident"
                      onClick={() =>
                        handleDelete(
                          resident.id,
                          resident.name
                        )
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
                        hover:bg-red-600
                        hover:text-white
                        transition
                      "
                    >
                      <FaTrash />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Mobile / Tablet Cards */}
      <div className="
        lg:hidden
        grid
        grid-cols-1
        md:grid-cols-2
        gap-4
      ">

        {filteredResidents.map((resident) => (

          <div
            key={resident.id}
            className="
              rounded-2xl
              border
              border-slate-100
              bg-white
              p-4
              shadow-sm
            "
          >

            <div className="
              flex
              items-start
              justify-between
              gap-3
            ">

              <div className="flex items-center gap-3">

                <div className="
                  w-11
                  h-11
                  shrink-0
                  rounded-full
                  bg-blue-100
                  text-blue-600
                  flex
                  items-center
                  justify-center
                  font-bold
                ">
                  {resident.name.charAt(0).toUpperCase()}
                </div>

                <div>

                  <h3 className="
                    font-semibold
                    text-slate-800
                  ">
                    {resident.name}
                  </h3>

                  <p className="
                    text-xs
                    text-slate-500
                  ">
                    {resident.flat}
                  </p>

                </div>

              </div>

              <span
                className={`
                  px-2.5
                  py-1
                  rounded-full
                  text-xs
                  font-semibold
                  ${
                    resident.status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }
                `}
              >
                {resident.status}
              </span>

            </div>

            <div className="
              mt-4
              space-y-2
              text-sm
            ">

              <div className="flex justify-between gap-3">
                <span className="text-slate-500">
                  Mobile
                </span>

                <span className="font-medium text-slate-700">
                  {resident.mobile}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-500">
                  Email
                </span>

                <span className="
                  font-medium
                  text-blue-600
                  truncate
                ">
                  {resident.email}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-500">
                  Due Amount
                </span>

                <span className="font-semibold text-slate-800">
                  ₹{Number(resident.due).toLocaleString("en-IN")}
                </span>
              </div>

            </div>

            <div className="
              mt-4
              pt-4
              border-t
              border-slate-100
              flex
              items-center
              justify-end
              gap-2
            ">

              <Link
                to={`/residents/${resident.id}`}
                className="
                  h-9
                  w-9
                  rounded-lg
                  bg-blue-100
                  text-blue-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaEye />
              </Link>

              <Link
                to={`/residents/edit/${resident.id}`}
                className="
                  h-9
                  w-9
                  rounded-lg
                  bg-yellow-100
                  text-yellow-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaEdit />
              </Link>

              <button
                type="button"
                onClick={() =>
                  handleDelete(
                    resident.id,
                    resident.name
                  )
                }
                className="
                  h-9
                  w-9
                  rounded-lg
                  bg-red-100
                  text-red-600
                  flex
                  items-center
                  justify-center
                "
              >
                <FaTrash />
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Empty State */}
      {filteredResidents.length === 0 && (

        <div className="
          py-16
          text-center
          rounded-2xl
          border
          border-dashed
          border-slate-200
          bg-slate-50
        ">

          <h3 className="
            text-lg
            font-semibold
            text-slate-700
          ">
            No Residents Found
          </h3>

          <p className="
            text-sm
            text-slate-500
            mt-2
          ">
            No resident matches your search.
          </p>

        </div>

      )}

    </div>
  );
}

export default ResidentTable;