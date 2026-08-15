import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";


const data = [
  { name: "Maintenance", value: 35 },
  { name: "Security", value: 25 },
  { name: "Electricity", value: 15 },
  { name: "Water", value: 10 },
  { name: "Garden", value: 8 },
  { name: "Others", value: 7 },
];


const COLORS = [
  "#2563EB",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
];



function ExpenseCategoryChart() {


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

      <div className="mb-5">

        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            text-slate-800
          "
        >
          Expense Categories
        </h2>


        <p
          className="
            text-sm
            text-gray-500
            mt-1
          "
        >
          Current month distribution
        </p>


      </div>





      {/* Chart */}

      <div
        className="
          w-full
          h-[260px]
          xs:h-[280px]
          sm:h-[320px]
          lg:h-[330px]
        "
      >


        <ResponsiveContainer
          width="100%"
          height="100%"
        >


          <PieChart>



            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius="35%"
              outerRadius="55%"
              paddingAngle={3}
              dataKey="value"
            >


              {data.map((entry, index) => (

                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />

              ))}


            </Pie>




            <Tooltip
              formatter={(value) =>
                `${value}%`
              }
            />



            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{
                fontSize: "12px",
                paddingTop: "10px",
              }}
            />



          </PieChart>


        </ResponsiveContainer>


      </div>






      {/* Footer */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          gap-3
          mt-5
        "
      >



        <div
          className="
            rounded-xl
            bg-slate-50
            p-3
          "
        >

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            Total Expense
          </p>


          <h3
            className="
              text-lg
              sm:text-xl
              font-bold
              text-slate-800
              mt-1
            "
          >
            ₹2,16,350
          </h3>


        </div>






        <div
          className="
            rounded-xl
            bg-slate-50
            p-3
          "
        >

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            Categories
          </p>


          <h3
            className="
              text-lg
              sm:text-xl
              font-bold
              text-slate-800
              mt-1
            "
          >
            6
          </h3>


        </div>



      </div>



    </div>

  );

}


export default ExpenseCategoryChart;