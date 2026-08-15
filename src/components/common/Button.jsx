import clsx from "clsx";


function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  icon,
  onClick,
}) {


const variants = {

primary:
"bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-xl hover:scale-[1.02]",


secondary:
"bg-white border border-slate-300 text-slate-700 hover:bg-slate-100",


success:
"bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-xl",


danger:
"bg-gradient-to-r from-red-500 to-rose-600 text-white hover:shadow-xl",


warning:
"bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:shadow-xl",


dark:
"bg-slate-900 text-white hover:bg-black",


ghost:
"bg-transparent border border-slate-300 hover:bg-slate-100",

};




const sizes = {


sm:
"px-3 py-2 text-xs sm:text-sm",


md:
"px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-base",


lg:
"px-5 py-3 sm:px-7 sm:py-4 text-base sm:text-lg",

};





return (


<button

type={type}

onClick={onClick}

disabled={disabled || loading}


className={clsx(

"rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap",

variants[variant],

sizes[size],


fullWidth && "w-full",


disabled && "opacity-60 cursor-not-allowed",


loading && "cursor-wait"

)}

>


{

loading ? (

<>


<svg

className="
animate-spin
h-4
w-4
sm:h-5
sm:w-5
"

fill="none"

viewBox="0 0 24 24"

>


<circle

cx="12"

cy="12"

r="10"

stroke="currentColor"

strokeWidth="4"

opacity=".2"

/>


<path

fill="currentColor"

d="M12 2a10 10 0 0110 10"

/>


</svg>


<span className="text-sm sm:text-base">

Loading...

</span>


</>


)

:

(


<>

{
icon && (

<span className="text-sm sm:text-base">

{icon}

</span>

)
}


<span>

{children}

</span>


</>


)


}



</button>


);


}


export default Button;