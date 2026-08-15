import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";


const data = [
  { month: "Jan", income: 280000, expense: 180000 },
  { month: "Feb", income: 310000, expense: 210000 },
  { month: "Mar", income: 350000, expense: 250000 },
  { month: "Apr", income: 390000, expense: 260000 },
  { month: "May", income: 420000, expense: 290000 },
  { month: "Jun", income: 460000, expense: 320000 },
];



function IncomeExpenseChart() {


  const formatCurrency = (value) => {
    return `₹${(value / 1000).toFixed(0)}K`;
  };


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
        overflow-hidden
      "
    >



      {/* Header */}

      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-4
          mb-5
        "
      >


        <div>

          <h2
            className="
              text-xl
              sm:text-2xl
              font-bold
              text-slate-800
            "
          >
            Income vs Expense
          </h2>


          <p
            className="
              text-gray-500
              text-sm
              mt-1
            "
          >
            Monthly financial overview
          </p>

        </div>



        <button
          className="
            w-full
            sm:w-auto
            px-5
            py-2
            rounded-xl
            bg-blue-50
            text-blue-600
            font-medium
            hover:bg-blue-600
            hover:text-white
            transition
            duration-300
          "
        >
          2026
        </button>



      </div>





      {/* Chart */}

      <div
        className="
          w-full
          h-[260px]
          sm:h-[320px]
          lg:h-[350px]
        "
      >


        <ResponsiveContainer
          width="100%"
          height="100%"
        >


          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -15,
              bottom: 0,
            }}
          >



            <defs>


              <linearGradient
                id="income"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#2563eb"
                  stopOpacity={0.5}
                />

                <stop
                  offset="95%"
                  stopColor="#2563eb"
                  stopOpacity={0}
                />

              </linearGradient>




              <linearGradient
                id="expense"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#ef4444"
                  stopOpacity={0.5}
                />

                <stop
                  offset="95%"
                  stopColor="#ef4444"
                  stopOpacity={0}
                />

              </linearGradient>


            </defs>




            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />



            <XAxis
              dataKey="month"
              tick={{
                fontSize: 12,
              }}
            />



            <YAxis
              tickFormatter={formatCurrency}
              tick={{
                fontSize: 12,
              }}
              width={45}
            />



            <Tooltip
              formatter={(value) =>
                `₹${value.toLocaleString("en-IN")}`
              }
            />




            <Area
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="#2563eb"
              fill="url(#income)"
              strokeWidth={3}
            />



            <Area
              type="monotone"
              dataKey="expense"
              name="Expense"
              stroke="#ef4444"
              fill="url(#expense)"
              strokeWidth={3}
            />



          </AreaChart>


        </ResponsiveContainer>


      </div>


    </div>

  );

}


export default IncomeExpenseChart;