import SummaryCard from "../../components/dashboard/SummaryCard";
import IncomeExpenseChart from "../../components/dashboard/IncomeExpenseChart";
import ExpenseCategoryChart from "../../components/dashboard/ExpenseCategoryChart";
import RecentTransactions from "../../components/dashboard/RecentTransactions";
import QuickAction from "../../components/dashboard/QuickAction";

function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Header */}
      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-4
        "
      >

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
            Dashboard
          </h1>


          <p
            className="
              text-gray-500
              mt-2
              text-sm
              sm:text-base
            "
          >
            Welcome back 👋 Here's what's happening in your society today.
          </p>

        </div>


        <button
          className="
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
            hover:scale-105
            transition
            duration-300
          "
        >
          + Add Transaction
        </button>


      </div>



      {/* Summary Cards */}
      <SummaryCard />



      {/* Charts Section */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-4
          sm:gap-6
        "
      >

        <div
          className="
            xl:col-span-2
            min-w-0
          "
        >
          <IncomeExpenseChart />
        </div>


        <div className="min-w-0">
          <ExpenseCategoryChart />
        </div>


      </div>





      {/* Bottom Section */}
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-4
          sm:gap-6
        "
      >

        <div
          className="
            xl:col-span-2
            min-w-0
          "
        >
          <RecentTransactions />
        </div>


        <div className="min-w-0">
          <QuickAction />
        </div>


      </div>


    </div>
  );
}

export default Dashboard;