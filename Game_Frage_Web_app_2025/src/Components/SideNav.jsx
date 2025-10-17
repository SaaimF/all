import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { sidebarContact } from "../Utils/DummyData";
import { IMAGES } from "../Utils/images";

const SideNav = ({ toggleBar, toggle }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);


  const toggele = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div
      className={` ${toggleBar
        ? "fixed lg:static md:w-[30%]  h-screen lg:min-h-screen z-10 lg:z-0 top-0  lg:block lg:w-[12%] transition-all  duration-500 overflow-y-auto "
        : "hidden lg:block lg:w-[286px] w-[80%] transition-all  duration-500 overflow-y-auto "
        }  bg-darkblues min-h-screen max transition-all  duration-500 overflow-y-auto lg:p-4 p-2  `}
    >

      <ul className="">
        <li className="py-5">

          <div className=" flex items-center justify-between">
            <p className=" uppercase pre-heading w-full font-bold font-vampire bg-gradient-to-r from-yellow via-goldenrod to-moonGlow text-transparent bg-clip-text">
              GameForge
            </p>
            <span className="w-fit">
              <img
                onClick={toggle}
                src={IMAGES.CANCELICON}
                alt={IMAGES.CANCELICON}
                className="w-[20px] h-[20px] cursor-pointer lg:hidden block"
              />
            </span>

          </div>
        </li>

        <div className="flex flex-col items-start md:gap-0 gap-2.5 md:py-6 py-3 ">
          {sidebarContact.map((items, ind) => {

            if (items.isDropdown) {
              return (
                <div key={ind} className="w-full md:mb-4 mb-2 text-whiteColor">
                  <button
                    type="button"
                    onClick={() => setIsOpen((prev) => ({ ...prev, [ind]: !prev[ind] }))}
                    className="flex items-center justify-between w-full  cursor-pointer">

                    <span className="flex-1 ml-3 heading5 font-semibold font-rubik text-left whitespace-nowrap ">{items.isDropdown && (items.label)}</span>
                    <span className="flex-1 ml-3 text-left whitespace-nowrap mt-1 ">{items.children.map((item) => item.name)}</span>
                    <svg
                      className={`w-6 h-6 transform transition-transform duration-200 ${isOpen[ind] ? "rotate-180" : ""
                        }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  {isOpen[ind] && (
                    <ul className=" w-full pt-4">
                      {
                        items.children.map((item, ind) => (
                          <li key={ind} className={`flex items-center md:py-4 py-2 md:px-4 rounded px-2 w-[full] md:gap-4 gap-2 ${location.pathname === item.path
                            ? "bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor "
                            : "text-whiteColor"} `}>
                            <img
                              className="w-[16px] "
                              src={location.pathname === item.path ? item.activeIcon : item.icon}
                              alt={item.icon}
                            />
                            <Link to={item.path} className="text2 font-semibold font-rubik">{item.label}</Link>
                          </li>
                        ))
                      }
                    </ul>
                  )}
                </div>
              );
            } else if (!items.isDropdown) {
              return (
                <li
                  key={ind}
                  className={`w-full rounded-md ${location.pathname === items.path
                    ? "bg-gradient-to-r from-yellow via-goldenrod to-yellow text-blackColor"
                    : "text-whiteColor"
                    }`}
                >
                  <Link to={items.path} className="flex items-center md:py-4 py-2 md:px-4 px-2 w-full">
                    <img
                      className="w-[16px]"
                      src={location.pathname === items.path ? items.activeIcon : items.icon}
                      alt={items.icon}
                    />
                    <span className="ml-3 text2 font-semibold font-rubik  ">{items.label}</span>
                  </Link>
                </li>

              );

            }
            else {
              return null;
            }
          })}
        </div>

      </ul >
    </div >
    // </div>
  );
};

export default SideNav;

