import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import Dropdown from "./Dropdown";

const NavBar = () => {
  const menuLinks = [
    { name: "Purchase", path: "/products/" },
    { name: "Rent", path: "/products/rent" },
    { name: "Service", path: "/products/service" },
  ];

  const iconLinks = [
    // { name: "Store", path: "/shop", icon: "store" },
    { name: "Contact", path: "/contact", icon: "contact" },
    { name: "Account", path: "/account", icon: "auth" },
    { name: "Cart", path: "/cart", icon: "cart" },
  ];

  const renderIcon = (icon) => {
    const icons = {
      
      contact: (
        <path d="M496-489v-321q0-12.75 8.63-21.38Q513.25-840 526-840h284q12.75 0 21.38 8.62Q840-822.75 840-810v192q0 12.75-8.62 21.37Q822.75-588 810-588H600l-104 99Zm60-159h224v-132H556v132Zm0 0v-132 132Zm239 528q-116 0-236.5-56T335-335Q232-438 176-558.5T120-795q0-19.29 12.86-32.14Q145.71-840 165-840h140q14 0 24 10t14 25l26.93 125.64Q372-665 369.5-653.5t-10.73 19.73L259-533q26 44 55 82t64 72q37 38 78 69.5t86 55.5l95-98q10-11 23.15-15 13.15-4 25.85-2l119 26q15 4 25 16.04 10 12.05 10 26.96v135q0 19.29-12.86 32.14Q814.29-120 795-120ZM229-588l81-82-23-110H180q2 42 13.5 88.5T229-588Zm369 363q41 19 89 31t93 14v-107l-103-21-79 83ZM229-588Zm369 363Z" />
      ),
      auth: (
        <path d="M222-255q63-44 125-67.5T480-346q71 0 133.5 23.5T739-255q44-54 62.5-109T820-480q0-145-97.5-242.5T480-820q-145 0-242.5 97.5T140-480q0 61 19 116t63 109Zm257.81-195q-57.81 0-97.31-39.69-39.5-39.68-39.5-97.5 0-57.81 39.69-97.31 39.68-39.5 97.5-39.5 57.81 0 97.31 39.69 39.5 39.68 39.5 97.5 0 57.81-39.69 97.31-39.68 39.5-97.5 39.5Zm.66 370Q398-80 325-111.5t-127.5-86q-54.5-54.5-86-127.27Q80-397.53 80-480.27 80-563 111.5-635.5q31.5-72.5 86-127t127.27-86q72.76-31.5 155.5-31.5 82.73 0 155.23 31.5 72.5 31.5 127 86t86 127.03q31.5 72.53 31.5 155T848.5-325q-31.5 73-86 127.5t-127.03 86Q562.94-80 480.47-80Zm-.47-60q55 0 107.5-16T691-212q-51-36-104-55t-107-19q-54 0-107 19t-104 55q51 40 103.5 56T480-140Zm0-370q34 0 55.5-21.5T557-587q0-34-21.5-55.5T480-664q-34 0-55.5 21.5T403-587q0 34 21.5 55.5T480-510Zm0-77Zm0 374Z" />
      ),
      cart: (
        <path d="M286.79-81Q257-81 236-102.21t-21-51Q215-183 236.21-204t51-21Q317-225 338-203.79t21 51Q359-123 337.79-102t-51 21Zm400 0Q657-81 636-102.21t-21-51Q615-183 636.21-204t51-21Q717-225 738-203.79t21 51Q759-123 737.79-102t-51 21ZM235-741l110 228h288l125-228H235Zm-30-60h589.07q22.97 0 34.95 21 11.98 21-.02 42L694-495q-11 19-28.56 30.5T627-453H324l-56 104h491v60H277q-42 0-60.5-28t.5-63l64-118-152-322H51v-60h117l37 79Zm140 288h288-288Z" />
      ),
    };
    return icons[icon];
  };

  return (
    <div className="z-50 sticky top-0 bg-white shadow-lg  ">
      <div className="flex flex-col justify-center items-center shadow-lg">
        {/* Desktop View */}
        <div className="w-full px-6 lg:px-12 h-20 md:h-16 bg-yellow-500 text-black hidden md:flex items-center justify-between text-lg md:text-2xl font-semibold">
          <Link to="/" className="text-xl md:text-2xl md:px-7">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              fill="#000000"
              className="h-8 md:h-12"
            >
              <path d="M754-81q-8 0-15-2.5T726-92L522-296q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l85-85q6-6 13-8.5t15-2.5q8 0 15 2.5t13 8.5l204 204q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13l-85 85q-6 6-13 8.5T754-81Zm0-95 29-29-147-147-29 29 147 147ZM205-80q-8 0-15.5-3T176-92l-84-84q-6-6-9-13.5T80-205q0-8 3-15t9-13l212-212h85l34-34-165-165h-57L80-765l113-113 121 121v57l165 165 116-116-43-43 56-56H495l-28-28 142-142 28 28v113l56-56 142 142q17 17 26 38.5t9 45.5q0 24-9 46t-26 39l-85-85-56 56-42-42-207 207v84L233-92q-6 6-13 9t-15 3Zm0-96 170-170v-29h-29L176-205l29 29Zm0 0-29-29 15 14 14 15Zm549 0 29-29-29 29Z" />
            </svg>
          </Link>

          <div className="w-[20em] mx-3 hidden md:flex justify-center items-center flex-col relative">
            <SearchBar />
          </div>

          <div className="flex justify-between">
            {iconLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className={`lg:px-3 px-2 flex items-center relative justify-center flex-col ${
                  index !== iconLinks.length - 1 ? "border-r-2 border-black" : ""
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 -960 960 960"
                  fill="#000000"
                  className="h-4 md:h-4 lg:h-6"
                >
                  {renderIcon(link.icon)}
                </svg>
                <div className="hidden md:text-xs lg:text-sm md:block">
                  {link.name}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Menu Links */}
        <div className="bg-gray-200 md:h-11 hidden md:flex md:w-full md:justify-center md:items-center">
          {menuLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="mx-7 transition border-black  duration-300 group relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-0.5 after:h-[2px] after:w-full after:bg-current after:origin-center after:transform after:scale-x-0 after:transition after:duration-300 hover:after:scale-x-100"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile View */}
        <div className="md:hidden w-full h-[6.5rem] bg-yellow-500 flex flex-col items-center justify-center">
          <div className="md:hidden w-full h-24 relative top-3 mb-2 px-3 bg-yellow-500 text-black flex justify-between text-lg md:text-2xl font-semibold items-center">
            <Dropdown />
            <Link
              to="/"
              className="text-xl absolute left-1/2 transform -translate-x-1/2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 -960 960 960"
                fill="#000000"
                className="h-9 sm:h-7 px-1 sm:px-2"
              >
                <path d="M754-81q-8 0-15-2.5T726-92L522-296q-6-6-8.5-13t-2.5-15q0-8 2.5-15t8.5-13l85-85q6-6 13-8.5t15-2.5q8 0 15 2.5t13 8.5l204 204q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13l-85 85q-6 6-13 8.5T754-81Zm0-95 29-29-147-147-29 29 147 147ZM205-80q-8 0-15.5-3T176-92l-84-84q-6-6-9-13.5T80-205q0-8 3-15t9-13l212-212h85l34-34-165-165h-57L80-765l113-113 121 121v57l165 165 116-116-43-43 56-56H495l-28-28 142-142 28 28v113l56-56 142 142q17 17 26 38.5t9 45.5q0 24-9 46t-26 39l-85-85-56 56-42-42-207 207v84L233-92q-6 6-13 9t-15 3Zm0-96 170-170v-29h-29L176-205l29 29Zm0 0-29-29 15 14 14 15Zm549 0 29-29-29 29Z" />
              </svg>
            </Link>

            <div className="flex justify-between">
              {iconLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="flex justify-center flex-col"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 -960 960 960"
                    fill="#000000"
                    className={`h-6 sm:h-7 px-1.5 sm:px-2 ${
                      index !== iconLinks.length - 1 ? "border-r-[1.55px] border-black" : ""
                    }`}
                  >
                    {renderIcon(link.icon)}
                  </svg>
                  <div className="hidden md:text-lg md:block">{link.name}</div>
                </Link>
              ))}
            </div>
          </div>
          <div className="md:hidden my-2 flex justify-center items-center">
            <SearchBar />
          </div>
        </div>
        <div className="bg-gray-200 h-9 md:hidden flex w-full justify-center items-center">
          {menuLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="mx-4 transition duration-300 group relative after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-0.5 after:h-[2px] after:w-full after:bg-current after:origin-center after:transform after:scale-x-0 after:transition after:duration-300 hover:after:scale-x-100"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
