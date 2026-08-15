import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaPlus,
  FaUsers,
  FaUserCheck,
  FaUserClock,
} from "react-icons/fa";

import ResidentTable from "../../components/residents/ResidentTable";

import { getResidents } from "../../data/residentStorage";

function ResidentList() {
  const [search, setSearch] = useState("");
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
   * Update stats when Add / Edit / Delete happens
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
   * Dynamic statistics
   */
  const totalResidents = residents.length;

  const paidResidents = useMemo(() => {
    return residents.filter(
      (resident) =>
        String(
          resident.status ||
            resident.maintenanceStatus ||
            ""
        ).toLowerCase() === "paid"
    ).length;
  }, [residents]);

  const pendingResidents = useMemo(() => {
    return residents.filter(
      (resident) =>
        String(
          resident.status ||
            resident.maintenanceStatus ||
            ""
        ).toLowerCase() === "pending"
    ).length;
  }, [residents]);

  const stats = [
    {
      title: "Total Residents",
      value: totalResidents,
      description: "Registered residents",
      icon: <FaUsers />,
      color: "bg-blue-500",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Paid Residents",
      value: paidResidents,
      description: "Payment completed",
      icon: <FaUserCheck />,
      color: "bg-green-500",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Pending Payments",
      value: pendingResidents,
      description: "Payment pending",
      icon: <FaUserClock />,
      color: "bg-red-500",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
  ];

  return (
    <div className="space-y-6">

      {/* =================================
          PAGE HEADER
      ================================== */}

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
        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <h1
              className="
                text-2xl
                font-bold
                text-slate-800
                sm:text-3xl
              "
            >
              Residents
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage society residents and their payment status.
            </p>
          </div>

          <Link
            to="/residents/add"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              shadow-lg
              shadow-blue-500/20
              transition
              hover:-translate-y-0.5
              hover:shadow-xl
            "
          >
            <FaPlus />
            Add Resident
          </Link>
        </div>
      </div>

      {/* =================================
          DYNAMIC STATISTICS
      ================================== */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

        {stats.map((item) => (
          <div
            key={item.title}
            className="
              rounded-2xl
              border
              border-slate-100
              bg-white
              p-5
              shadow-sm
              transition
              duration-200
              hover:-translate-y-1
              hover:shadow-md
              sm:p-6
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>

                <h2
                  className={`
                    mt-2
                    text-3xl
                    font-bold
                    sm:text-4xl
                    ${
                      item.title === "Paid Residents"
                        ? "text-green-600"
                        : item.title === "Pending Payments"
                        ? "text-red-600"
                        : "text-slate-800"
                    }
                  `}
                >
                  {item.value}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  {item.description}
                </p>
              </div>

              <div
                className={`
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  text-lg
                  ${item.iconBg}
                  ${item.iconColor}
                  sm:h-14
                  sm:w-14
                `}
              >
                {item.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* =================================
          SEARCH
      ================================== */}

      <div
        className="
          rounded-2xl
          border
          border-slate-100
          bg-white
          p-4
          shadow-sm
          sm:p-5
        "
      >
        <div
          className="
            flex
            flex-col
            gap-4
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          <div className="w-full lg:max-w-xl">

            <input
              type="text"
              placeholder="Search by name, flat, mobile or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
            />

          </div>

          <div className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {totalResidents}
            </span>{" "}
            residents
          </div>
        </div>
      </div>

      {/* =================================
          RESIDENT TABLE
      ================================== */}

      <ResidentTable search={search} />

    </div>
  );
}

export default ResidentList;