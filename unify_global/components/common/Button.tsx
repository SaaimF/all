export default function Button({ children, className = "",animColor = "", ...props }:any) {
    return (
      <button
        {...props}
        className={
          "relative inline-flex items-center justify-start px-6 py-3 overflow-hidden font-medium transition-all rounded-full border-2 border-primary group " +
          className
        }
      >
        <span className={"w-48 h-48 rounded rotate-[-40deg] bg-white absolute bottom-0 left-0 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-8 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0" + animColor}></span>
        <span className="relative w-full text-left text-white group-hover:text-primary transition-colors duration-300 ease-in-out flex gap-4 ">
          {children}
        </span>
      </button>
    );
  }
  
  export function Button2({ children, className = "", ...props }:any) {
    return (
      <button
        {...props}
        className={
          "relative flex items-center justify-start px-6 py-3 overflow-hidden font-medium transition-all rounded-full border-2 border-primary group " +
          className
        }
      >
        <span className={"w-full h-48 rounded rotate-[-40deg] bg-white absolute bottom-0 left-0 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-8 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"}></span>
        <span className="relative w-full text-left text-white group-hover:text-primary transition-colors duration-300 ease-in-out flex gap-4 justify-center items-center">
          {children}
        </span>
      </button>
    );
  }