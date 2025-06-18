import React, { use } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../AuthContext";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const navigate = useNavigate();

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/allServices">Service</NavLink>
      </li>
      <li>
        <div className="relative group inline-block">
          <button className="">Dashboard</button>
          {/* dropdown */}
          <div className="absolute hidden group-hover:block shadow-md mt-1 w-35 rounded z-10">
            <NavLink to="/addService" className="block px-4 py-2">
              Add Service
            </NavLink>
            <NavLink to="/manageService" className="block px-4 py-2">
              Manage Service
            </NavLink>
            <NavLink to="/bookedService" className="block px-4 py-2">
              Booked Services
            </NavLink>
            <NavLink to="/serviceToDo" className="block px-4 py-2">
              Service To Do
            </NavLink>
          </div>
        </div>
      </li>
    </>
  );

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
    <div className="bg-base-100 shadow-sm">
      <div className="navbar  w-11/12 xl:w-5/6 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
          </div>
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <div>
            {user && (
              <NavLink
                to="/profile"
                className="flex items-center gap-2 group relative mr-4 ml-3"
              >
                <img
                  className="w-10 h-10 border-[#F3454F] border-1 rounded-full p-1"
                  src={user.photoURL}
                  alt="Profile"
                />
              </NavLink>
            )}
          </div>
          {user ? (
            <div className="flex  items-center gap-2 group relative mr-2 ml-3">
              <NavLink
                onClick={handleLogout}
                to="/auth/login"
                className="rounded-md text-white w-full py-2  bg-[#FF9898] hover:opacity-90 transition btn btn-sm"
              >
                {" "}
                Log Out
              </NavLink>
            </div>
          ) : (
            <div className="flex">
              {/* <NavLink
          className="py-1 px-2  font-bold bg-[#FF9898] text-white mx-2 btn btn-sm"
          to="/auth/signup">Sign Up
          </NavLink> */}
              <NavLink
                to="/login"
                className=" py-2 btn-sm bg-[#FF9898] text-white  btn "
              >
                Login
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
