import React, { useState } from "react";
import SideNav from "./SideNav";
import Footer from "./Footer";
import NotificationDropdown from "./NotificationDropdown";
import ProfileDropdown from "./ProfileDropdown";
import SearchInput from "./SearchInput";

const Container = ({ mainStyle, children, name }) => {
  const [toggleBar, setToggleBar] = useState(false);
  const getUser = localStorage.getItem("user");
  const user = JSON.parse(getUser);

  const changeToggle = () => {
    setToggleBar(!toggleBar);
  };

  return (
    // <div className="grid grid-cols-12 w-full">
    <div className="flex flex-nowrap w-full h-full">
      {/* <div className={`transition-all duration-500`}> */}
      <SideNav toggleBar={toggleBar} toggle={changeToggle} />
      {/* </div> */}
      <div
        className={`${toggleBar ? "w-full lg:w-full" : "w-full"
          } transition-all duration-500 h-full`}
      >
        <header
          className={`sm:p-5 flex justify-between items-center bg-Navbar p-4 bg-darkblues`}
        >
          <div className="flex items-center gap-4 cursor-pointer">
            <p
              onClick={changeToggle}
              className="uppercase pre-heading font-bold font-vampire bg-gradient-to-r from-yellow via-goldenrod to-moonGlow text-transparent bg-clip-text lg:hidden block">
              GameForge
            </p>
          </div>
          <div className="flex items-center md:gap-10 gap-2 md:pr-6 pr-2 ">

            <SearchInput />

            <span className="cursor-pointer w-fit">

              <NotificationDropdown />
            </span>

            <ProfileDropdown userName={user?.user?.roleNames.map((admin)=>(admin))} />
          </div>
        </header>

        <div className={`${mainStyle} bg-BackgroundColor  md:p-6 p-4 w-[98%] mx-auto`}>
          {children}
          <div className="">
            <Footer />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Container;
