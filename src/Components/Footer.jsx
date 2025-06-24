import React from "react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { PiXLogoBold } from "react-icons/pi";
import { NavLink } from "react-router";

const Footer = () => {
  return (
      <section>
        <footer className="footer bg-base-200 text-base-content border-base-300 px-10 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 justify-between w-full items-baseline-last">
          <aside className="items-center flex-row">
          <img src="/img/dakpion-logo.png" className="h-15" alt="Dakpion-logo" />
          <p>
            DAKPION.COM
            <br />
            Providing reliable Services since 1992
          </p>
        </aside>
        <nav className="md:justify-self-end">
          <div className="grid grid-flow-col gap-4 text-2xl text-indigo-700 mt-5">
            <a href="https://x.com/Siamun__Shakib" target="blank">
              <PiXLogoBold/>
            </a>
            <a href="https://www.linkedin.com/in/siamun-shakib-608845255/" target="blank">
              <FaLinkedin/>
            </a>
            <a href="https://www.facebook.com/siamun.shakib.2024/" target="blank">
              <FaFacebook/>
            </a>
          </div>
        </nav>
        </div>
        <div className="w-full h-[2px] rounded-2xl bg-gradient-to-l from-indigo-500 via-purple-500 to-pink-500"></div>
      </footer>
        <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
          <nav>
            <h6 className="footer-title">Services</h6>
            <NavLink to="/addService" className="block transition-all duration-300 ease-in-out hover:ml-2">Add Service</NavLink>
            <NavLink to="/manageService" className="block transition-all duration-300 ease-in-out hover:ml-2">Manage Service</NavLink>
            <NavLink to="/bookedService" className="block transition-all duration-300 ease-in-out hover:ml-2">Booked Services</NavLink>
            <NavLink to="/serviceToDo" className="block transition-all duration-300 ease-in-out hover:ml-2">Service To Do</NavLink>
          </nav>
          <nav>
            <h6 className="footer-title">Company</h6>
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Contact</a>
            <a className="link link-hover">Jobs</a>
            <a className="link link-hover">Press kit</a>
          </nav>
          <nav>
            <h6 className="footer-title">Legal</h6>
            <a className="link link-hover">Terms of use</a>
            <a className="link link-hover">Privacy policy</a>
            <a className="link link-hover">Cookie policy</a>
          </nav>
      </footer>
      
    </section>
  );
};

export default Footer;
