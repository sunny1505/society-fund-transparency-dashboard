import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUsers,
  FaUserCheck,
  FaUserClock,
  FaPlus,
  FaSearch,
} from "react-icons/fa";

import ResidentTable from "../../components/residents/ResidentTable";

function Residents() {
  const [search, setSearch] = useState("");

  return (
    <div className="w-full space-y-6">

      {/* =========================
          PAGE HEADER
      ========================== */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 sm:p-6 lg:p-7">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          <div className="flex items-center gap-4">

            <div
              className="
                w-14 h-14
                sm:w-16 sm:h-16
                rounded-2xl
                bg-blue-100
                text-blue-600
                flex
                items-center
                justify-center
                text-2xl
                sm:text-3xl
                flex-shrink-0
              "
            >
              <FaUsers />
            </div>

            <div>
              <h1
                className="
                  text-2xl
                  sm:text-3xl
                  lg:text-4xl
                  font-bold
                  text-slate-800
                "
              >
                Residents
              </h1>

              <p className="mt-1 text-sm sm:text-base text-slate-500">
                Manage society residents and their payment status.
              </p>
            </div>

          </div>


          <Link
            to="/residents/add"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              w-full
              sm:w-auto
              px-5
              sm:px-6
              py-3
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              text-white
              font-semibold
              shadow-lg
              shadow-blue-500/20
              hover:shadow-xl
              hover:-translate-y-0.5
              transition-all
              duration-300
            "
          >
            <FaPlus />
            <span>Add Resident</span>
          </Link>

        </div>

      </section>


      {/* =========================
          SUMMARY CARDS
      ========================== */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">

        {/* Total */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">

          <div className="flex items-center justify-between gap-4">

            <div>

              <p className="text-sm sm:text-base text-slate-500">
                Total Residents
              </p>

              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-800">
                248
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Registered residents
              </p>

            </div>

            <div
              className="
                w-14 h-14
                rounded-2xl
                bg-blue-100
                text-blue-600
                flex
                items-center
                justify-center
                text-xl
                flex-shrink-0
              "
            >
              <FaUsers />
            </div>

          </div>

        </div>


        {/* Paid */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">

          <div className="flex items-center justify-between gap-4">

            <div>

              <p className="text-sm sm:text-base text-slate-500">
                Paid Residents
              </p>

              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-green-600">
                214
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Payment completed
              </p>

            </div>

            <div
              className="
                w-14 h-14
                rounded-2xl
                bg-green-100
                text-green-600
                flex
                items-center
                justify-center
                text-xl
                flex-shrink-0
              "
            >
              <FaUserCheck />
            </div>

          </div>

        </div>


        {/* Pending */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6">

          <div className="flex items-center justify-between gap-4">

            <div>

              <p className="text-sm sm:text-base text-slate-500">
                Pending Payments
              </p>

              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-red-600">
                34
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Payment pending
              </p>

            </div>

            <div
              className="
                w-14 h-14
                rounded-2xl
                bg-red-100
                text-red-600
                flex
                items-center
                justify-center
                text-xl
                flex-shrink-0
              "
            >
              <FaUserClock />
            </div>

          </div>

        </div>

      </section>


      {/* =========================
          SEARCH
      ========================== */}
      <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 sm:p-5">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

          <div className="relative w-full lg:max-w-2xl">

            <FaSearch
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, flat, mobile or email..."
              className="
                w-full
                h-14
                pl-11
                pr-4
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                text-slate-700
                placeholder:text-slate-400
                outline-none
                focus:bg-white
                focus:border-blue-500
                focus:ring-4
                focus:ring-blue-100
                transition
              "
            />

          </div>

          <div className="text-sm text-slate-500 lg:text-right">

            {search ? (
              <span>
                Searching for{" "}
                <span className="font-semibold text-slate-700">
                  "{search}"
                </span>
              </span>
            ) : (
              <span>Showing all residents</span>
            )}

          </div>

        </div>

      </section>


      {/* =========================
          RESIDENT TABLE
      ========================== */}
      <section
        className="
          bg-white
          rounded-2xl
          border
          border-slate-100
          shadow-sm
          overflow-hidden
        "
      >

        <div
          className="
            px-5
            sm:px-6
            py-5
            border-b
            border-slate-100
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-3
          "
        >

          <div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Resident List
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all society residents.
            </p>

          </div>

          <div className="text-sm font-semibold text-slate-500">
            248 Residents
          </div>

        </div>


        {/* ACTUAL TABLE COMPONENT */}
        <ResidentTable search={search} />

      </section>

    </div>
  );
}

export default Residents;