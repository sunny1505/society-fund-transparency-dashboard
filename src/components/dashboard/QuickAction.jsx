import {
  FaUserPlus,
  FaMoneyBillWave,
  FaWallet,
  FaFileAlt,
  FaChartLine,
  FaCog,
} from "react-icons/fa";


const actions = [
  {
    title: "Add Resident",
    icon: <FaUserPlus />,
    color: "from-blue-500 to-indigo-600",
  },

  {
    title: "Add Income",
    icon: <FaMoneyBillWave />,
    color: "from-green-500 to-emerald-600",
  },

  {
    title: "Add Expense",
    icon: <FaWallet />,
    color: "from-red-500 to-pink-600",
  },

  {
    title: "Reports",
    icon: <FaFileAlt />,
    color: "from-yellow-500 to-orange-500",
  },

  {
    title: "Analytics",
    icon: <FaChartLine />,
    color: "from-purple-500 to-violet-600",
  },

  {
    title: "Settings",
    icon: <FaCog />,
    color: "from-slate-600 to-slate-800",
  },
];



function QuickAction() {


  return (

    <div
      className="
        bg-white
        rounded-2xl
        p-4
        sm:p-5
        lg:p-6
        shadow-sm
        w-full
      "
    >



      {/* Header */}

      <div className="mb-5">

        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            text-slate-800
          "
        >
          Quick Actions
        </h2>


        <p
          className="
            text-sm
            text-gray-500
            mt-1
          "
        >
          Manage your society activities quickly
        </p>


      </div>






      {/* Action Cards */}

      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          gap-3
          sm:gap-4
        "
      >

        {
          actions.map((item,index)=>(

            <button
              key={index}
              className="
                group
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
                hover:bg-white
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                p-3
                sm:p-5
                text-center
              "
            >


              <div
                className={`
                  mx-auto
                  flex
                  h-10
                  w-10
                  sm:h-14
                  sm:w-14
                  items-center
                  justify-center
                  rounded-xl
                  bg-gradient-to-r
                  ${item.color}
                  text-white
                  text-lg
                  sm:text-xl
                  shadow-md
                  group-hover:scale-110
                  transition
                  duration-300
                `}
              >
                {item.icon}
              </div>




              <p
                className="
                  mt-3
                  text-xs
                  sm:text-sm
                  font-semibold
                  text-slate-700
                "
              >
                {item.title}
              </p>


            </button>


          ))
        }


      </div>







      {/* Bottom Section */}

      <div
        className="
          mt-6
          rounded-2xl
          bg-gradient-to-r
          from-blue-50
          to-indigo-50
          p-4
          sm:p-5
        "
      >


        <p
          className="
            text-sm
            text-gray-600
          "
        >
          Financial health is stable with
        </p>



        <h3
          className="
            text-3xl
            sm:text-4xl
            font-bold
            text-blue-700
            mt-1
          "
        >
          94%
        </h3>



        <p
          className="
            text-sm
            text-gray-600
            mt-1
          "
        >
          collection efficiency this month.
        </p>




        <button
          className="
            mt-5
            w-full
            sm:w-auto
            px-5
            py-3
            rounded-xl
            bg-white
            text-blue-700
            font-semibold
            shadow-sm
            hover:scale-105
            transition-all
            duration-300
          "
        >
          View Detailed Report
        </button>


      </div>



    </div>

  );

}


export default QuickAction;