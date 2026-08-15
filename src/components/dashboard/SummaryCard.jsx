import {
  FaWallet,
  FaArrowTrendUp,
  FaArrowTrendDown,
  FaUsers,
} from "react-icons/fa6";


const cards = [
  {
    title: "Total Balance",
    value: "₹18,45,250",
    icon: <FaWallet />,
    color: "from-blue-600 to-indigo-600",
    bg: "bg-blue-50",
    text: "text-blue-600",
    change: "+12.5%",
  },

  {
    title: "Monthly Income",
    value: "₹3,42,800",
    icon: <FaArrowTrendUp />,
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50",
    text: "text-green-600",
    change: "+8.2%",
  },

  {
    title: "Monthly Expense",
    value: "₹2,16,350",
    icon: <FaArrowTrendDown />,
    color: "from-red-500 to-rose-600",
    bg: "bg-red-50",
    text: "text-red-600",
    change: "-3.4%",
  },

  {
    title: "Residents",
    value: "248",
    icon: <FaUsers />,
    color: "from-purple-600 to-pink-600",
    bg: "bg-purple-50",
    text: "text-purple-600",
    change: "+18",
  },
];


function SummaryCard() {

  return (

    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-4
        sm:gap-6
      "
    >

      {cards.map((card, index) => (

        <div
          key={index}
          className="
            relative
            overflow-hidden
            bg-white
            rounded-2xl
            p-5
            sm:p-6
            shadow-sm
            hover:shadow-xl
            transition-all
            duration-300
            group
          "
        >


          {/* Background Circle */}

          <div
            className={`
              absolute
              -right-10
              -top-10
              h-32
              w-32
              sm:h-36
              sm:w-36
              rounded-full
              bg-gradient-to-br
              ${card.color}
              opacity-10
              group-hover:scale-125
              transition
              duration-500
            `}
          />


          {/* Icon */}

          <div
            className={`
              relative
              flex
              h-12
              w-12
              sm:h-16
              sm:w-16
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-r
              ${card.color}
              text-white
              text-xl
              sm:text-2xl
              shadow-lg
            `}
          >
            {card.icon}
          </div>



          {/* Title */}

          <h4
            className="
              mt-5
              sm:mt-6
              text-sm
              sm:text-base
              text-gray-500
              font-medium
            "
          >
            {card.title}
          </h4>




          {/* Value */}

          <h2
            className="
              mt-2
              text-2xl
              sm:text-3xl
              font-bold
              text-slate-800
              break-words
            "
          >
            {card.value}
          </h2>




          {/* Footer */}

          <div
            className="
              mt-5
              sm:mt-6
              flex
              flex-wrap
              items-center
              justify-between
              gap-2
            "
          >

            <span
              className={`
                px-3
                py-1
                rounded-full
                text-xs
                sm:text-sm
                font-semibold
                ${card.bg}
                ${card.text}
              `}
            >
              {card.change}
            </span>


            <span
              className="
                text-xs
                sm:text-sm
                text-gray-400
              "
            >
              This Month
            </span>


          </div>


        </div>

      ))}


    </div>

  );
}


export default SummaryCard;