function ResidentLayout() {

  return (

    <div
      className="
        w-full
        min-h-screen
        bg-slate-100
        p-3
        sm:p-4
        md:p-6
        lg:p-8
      "
    >

      <div
        className="
          w-full
          max-w-[1800px]
          mx-auto
          bg-white
          rounded-2xl
          shadow-sm
          p-4
          sm:p-6
          lg:p-8
        "
      >

        <h1
          className="
            text-xl
            sm:text-2xl
            lg:text-3xl
            font-bold
            text-slate-800
          "
        >
          Resident Layout
        </h1>


        <p
          className="
            mt-2
            text-sm
            sm:text-base
            text-gray-500
          "
        >
          Manage resident related information and activities.
        </p>


      </div>


    </div>

  );

}


export default ResidentLayout;