import React, { use, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../AuthContext";
import Swal from "sweetalert2";
import { FaBarsStaggered, FaRocket } from "react-icons/fa6";
import { FaSignOutAlt } from "react-icons/fa";
import { IoLogOutOutline } from "react-icons/io5";
import { IoIosArrowDown, IoIosLogIn } from "react-icons/io";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const navigate = useNavigate();

const links = (
    <>
      <li>
        <NavLink to="/" className={({isActive}) => isActive ? "text-indigo-700 underline underline-offset-4 font-bold"
      : "hover:text-indigo-600 transition duration-200" }>
        <span className="text-primary hover:text-indigo-700 transition duration-200">Home</span>
        </NavLink>
      </li>
      <li>
        <NavLink to="/allServices" className={({isActive}) => isActive ? "text-indigo-700 underline underline-offset-4 font-bold" : "hover:text-indigo-600 transition duration-200"}>
        <span className="text-primary hover:text-indigo-700 transition duration-200">Service</span>
        </NavLink>
      </li>
      <li>
        {
          user && 
          <div className="relative group inline-block">
          <button className="flex items-center gap-x-1">Dashboard <IoIosArrowDown /></button>
          {/* dropdown */}
          <div className="absolute hidden group-hover:block shadow-xl mt-1 w-40 rounded-lg z-10 bg-base-200 text-primary">
            <NavLink to="/addService" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Add Service
            </NavLink>
            <NavLink to="/manageService" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Manage Service
            </NavLink>
            <NavLink to="/bookedService" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Booked Services
            </NavLink>
            <NavLink to="/serviceToDo" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Service To Do
            </NavLink>
          </div>
          <div>
            
          </div>
        </div>
        }
      </li>
    </>
  );

const responsiveLinks = (
    <>
      <li>
        <NavLink to="/" className={({isActive}) => isActive ? "text-indigo-700 underline underline-offset-4 font-bold"
      : "hover:text-indigo-600 transition duration-200" }>
        <span className="text-primary hover:text-indigo-700 transition duration-200">Home</span>
        </NavLink>
      </li>
      <li>
        <NavLink to="/allServices" className={({isActive}) => isActive ? "text-indigo-700 underline underline-offset-4 font-bold" : "hover:text-indigo-600 transition duration-200" }>
        <span className="text-primary hover:text-indigo-700 transition duration-200">Service</span>
        </NavLink>
      </li>
      <li>
        {
          user && 
          <div className="relative group inline-block">
          <button className="flex items-center gap-x-1">Dashboard <IoIosArrowDown /></button>
          {/* dropdown */}
          <div className=" shadow-xl mt-1 w-40 rounded-lg z-10 bg-base-200 text-primary">
            <NavLink to="/addService" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Add Service
            </NavLink>
            <NavLink to="/manageService" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Manage Service
            </NavLink>
            <NavLink to="/bookedService" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Booked Services
            </NavLink>
            <NavLink to="/serviceToDo" className="block px-4 py-2 hover:bg-gray-200/50 m-2 rounded-lg">
              Service To Do
            </NavLink>
          </div>
          <div>
            
          </div>
        </div>
        }
      </li>
    </>
  );

   // theme control
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  // logout function
  const handleLogout = () => {
    logOut()
      .then(() => {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Logged Out Success",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      })
      .catch(() => {});
  };

  return (

<div className="sticky  w-full top-0 z-50 bg-base-300/70 backdrop-blur-md border-b border-white/20 shadow-md">
  <div className="navbar w-11/12 xl:w-5/6 mx-auto px-0 py-3 flex items-center justify-between">
    
    {/* Navbar start */}
    <div className="navbar-start flex items-center gap-3">
      <div className="dropdown relative w-fit">
        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-primary text-2xl hover:text-indigo-700 transition-colors duration-300">
          <FaBarsStaggered />
        </div>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 p-4 shadow-2xl rounded-box w-52 bg-base-200 backdrop-blur-lg border border-white/20 text-primary">

          <div className="bg-black/0 p-1 rounded-lg flex justify-between items-center z-10">
              {user && (
              <NavLink to="/" className="relative group hover:scale-105 transition-transform duration-200">
                <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-br from-green-400 via-emerald-500 to-teal-400 shadow-[0_0_15px_4px_rgba(0,255,180,0.4)] animate-pulse">
                  <img
                    src={user.photoURL || 'https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png'}
                    alt="Profile"
                    className="w-full h-full mx-auto rounded-full object-cover"
                  />
                </div>
              </NavLink>
              )}
              {user ? (
                <NavLink onClick={handleLogout}
                      to="/login"
                      className="relative inline-flex items-center px-3 uppercase tracking-widest h-6 text-white
                        bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                        rounded-lg
                        shadow-lg shadow-indigo-900/50
                        focus:outline-none focus:ring-4 focus:ring-indigo-500
                        overflow-hidden
                        transition duration-300 ease-in-out
                        hover:brightness-110 hover:scale-105 text-xs font-semibold">
                      <span className="absolute  left-0 top-0 h-full w-8 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
                      Log Out
                </NavLink>
              ) : (
                <NavLink 
                      to="/login"
                      className="relative inline-flex items-center px-4 uppercase tracking-widest m-1 h-8 text-white
                        bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                        rounded-lg
                        shadow-lg shadow-indigo-900/50
                        focus:outline-none focus:ring-4 focus:ring-indigo-500
                        overflow-hidden
                        transition duration-300 ease-in-out
                        hover:brightness-110 hover:scale-105 text-sm font-semibold">
                      <span className="absolute  left-0 top-0 h-full w-8 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
                      Log in
                      <IoIosLogIn className=" text-lg text-white" />
                </NavLink>
              )}
          </div>
          {responsiveLinks}
          
        </ul>
        
      </div>
      <a href="/"><img src="/img/dakpion-logo.png" className="h-13 hidden lg:flex" alt="Logo" /></a>
    </div>

    {/* Navbar center */}
   <div className="navbar-center">
          <a href="/"><img src="/img/dakpion-logo.png" className="h-13 lg:hidden" alt="Logo" /></a>
         <div className=" hidden lg:flex">
            <ul className="menu menu-horizontal px-1 gap-6 font-semibold text-primary">
              {links}
            </ul>
          </div>
   </div>

    {/* Navbar end */}
    <div className="navbar-end flex items-center gap-4 ">
      {user && (
        <NavLink to="/" className="relative group hover:scale-105 transition-transform duration-200 hidden md:flex">
          <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-br from-green-400 via-emerald-500 to-teal-400 shadow-[0_0_15px_4px_rgba(0,255,180,0.4)] animate-pulse">
            <img
              src={user.photoURL || 'https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png'}
              alt="Profile"
              className="w-full h-full mx-auto rounded-full object-cover"
            />
          </div>
          <span className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full animate-ping opacity-75" />
          <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full" />
        </NavLink>
      )}

       {/* theme control */}
          <button onClick={toggleTheme} className="btn btn-sm rounded-full">
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            
          </button>

      {user ? (
        <NavLink onClick={handleLogout}
              to="/login"
              className="relative  hidden lg:inline-flex items-center gap-3 px-4 py-2 uppercase tracking-widest text-white
                bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                rounded-lg
                shadow-lg shadow-indigo-900/50
                focus:outline-none focus:ring-4 focus:ring-indigo-500
                overflow-hidden
                transition duration-300 ease-in-out
                hover:brightness-110 hover:scale-105 text-sm font-semibold ">
              <span className="absolute  left-0 top-0 h-full w-8 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
              Log Out
              <IoLogOutOutline className=" text-lg text-white" />
        </NavLink>
      ) : (
        <NavLink 
              to="/login"
              className="relative hidden lg:inline-flex items-center gap-3 px-4 py-2 uppercase tracking-widest text-white
                bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                rounded-lg
                shadow-lg shadow-indigo-900/50
                focus:outline-none focus:ring-4 focus:ring-indigo-500
                overflow-hidden
                transition duration-300 ease-in-out
                hover:brightness-110 hover:scale-105 text-sm font-semibold">
              <span className="absolute  left-0 top-0 h-full w-8 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>
              Log in
              <IoIosLogIn className=" text-lg text-white" />
        </NavLink>
      )}
    </div>
  </div>
</div>





  );
};

export default Navbar;
