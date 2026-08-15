import {
  FaEye,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";


const transactions = [
  {
    id: "#TRX-1001",
    resident: "Rahul Sharma",
    flat: "A-101",
    amount: "₹5,000",
    mode: "UPI",
    date: "07 Aug 2026",
    status: "Paid",
  },
  {
    id: "#TRX-1002",
    resident: "Amit Verma",
    flat: "B-203",
    amount: "₹4,500",
    mode: "Cash",
    date: "06 Aug 2026",
    status: "Pending",
  },
  {
    id: "#TRX-1003",
    resident: "Priya Singh",
    flat: "C-305",
    amount: "₹6,000",
    mode: "Bank",
    date: "05 Aug 2026",
    status: "Paid",
  },
  {
    id: "#TRX-1004",
    resident: "Neha Gupta",
    flat: "D-110",
    amount: "₹5,500",
    mode: "UPI",
    date: "05 Aug 2026",
    status: "Paid",
  },
  {
    id: "#TRX-1005",
    resident: "Vikas Kumar",
    flat: "E-502",
    amount: "₹4,800",
    mode: "Card",
    date: "04 Aug 2026",
    status: "Pending",
  },
];



function RecentTransactions() {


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
            Recent Transactions
          </h2>


          <p
            className="
              text-sm
              text-gray-500
              mt-1
            "
          >
            Latest society payments
          </p>


        </div>



        <button
          className="
            w-full
            sm:w-auto
            px-5
            py-2
            rounded-xl
            bg-blue-600
            text-white
            hover:bg-blue-700
            transition
            duration-300
          "
        >
          View All
        </button>


      </div>





      {/* Desktop Table */}

      <div
        className="
          hidden
          md:block
          overflow-x-auto
        "
      >

        <table
          className="
            w-full
            text-left
          "
        >

          <thead>

            <tr
              className="
                border-b
                text-gray-500
                text-sm
              "
            >

              <th className="py-3">
                ID
              </th>

              <th>
                Resident
              </th>

              <th>
                Flat
              </th>

              <th>
                Amount
              </th>

              <th>
                Mode
              </th>

              <th>
                Date
              </th>

              <th>
                Status
              </th>

              <th>
                Action
              </th>

            </tr>

          </thead>



          <tbody>


            {
              transactions.map((item)=>(

                <tr
                  key={item.id}
                  className="
                    border-b
                    hover:bg-gray-50
                    transition
                  "
                >

                  <td className="py-4 font-medium">
                    {item.id}
                  </td>


                  <td>
                    {item.resident}
                  </td>


                  <td>
                    {item.flat}
                  </td>


                  <td className="font-semibold">
                    {item.amount}
                  </td>


                  <td>
                    {item.mode}
                  </td>


                  <td>
                    {item.date}
                  </td>



                  <td>

                    {
                      item.status === "Paid" ? (

                        <span
                          className="
                            inline-flex
                            items-center
                            gap-2
                            bg-green-100
                            text-green-700
                            px-3
                            py-1
                            rounded-full
                            text-sm
                          "
                        >
                          <FaCheckCircle />
                          Paid
                        </span>

                      ) : (

                        <span
                          className="
                            inline-flex
                            items-center
                            gap-2
                            bg-yellow-100
                            text-yellow-700
                            px-3
                            py-1
                            rounded-full
                            text-sm
                          "
                        >
                          <FaClock />
                          Pending
                        </span>

                      )
                    }


                  </td>



                  <td>

                    <button
                      className="
                        w-9
                        h-9
                        rounded-xl
                        bg-blue-100
                        text-blue-600
                        hover:bg-blue-600
                        hover:text-white
                        transition
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <FaEye />
                    </button>

                  </td>



                </tr>


              ))
            }


          </tbody>


        </table>


      </div>






      {/* Mobile Cards */}

      <div
        className="
          md:hidden
          space-y-4
        "
      >

        {
          transactions.map((item)=>(

            <div
              key={item.id}
              className="
                border
                rounded-xl
                p-4
                space-y-3
              "
            >

              <div className="flex justify-between">

                <span className="font-semibold">
                  {item.id}
                </span>


                {
                  item.status === "Paid" ? (

                    <span
                      className="
                        text-green-700
                        bg-green-100
                        px-3
                        py-1
                        rounded-full
                        text-xs
                      "
                    >
                      Paid
                    </span>

                  ) : (

                    <span
                      className="
                        text-yellow-700
                        bg-yellow-100
                        px-3
                        py-1
                        rounded-full
                        text-xs
                      "
                    >
                      Pending
                    </span>

                  )
                }


              </div>



              <p>
                👤 {item.resident}
              </p>


              <p>
                🏠 {item.flat}
              </p>


              <p>
                💰 {item.amount}
              </p>


              <p>
                📅 {item.date}
              </p>


              <button
                className="
                  w-full
                  py-2
                  rounded-xl
                  bg-blue-100
                  text-blue-600
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >
                <FaEye />
                View
              </button>


            </div>


          ))
        }


      </div>



    </div>

  );

}


export default RecentTransactions;