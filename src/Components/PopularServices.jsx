// import React, { use } from 'react';

import axios from "axios";
import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaMoneyBillWave, FaRocket, FaSearch,   } from "react-icons/fa";
import { Link, useParams } from "react-router";
import { AuthContext } from "../../AuthContext";
import Swal from "sweetalert2";

const PopularServices = () => {
    const [services, setServices] = useState([]);
    const displayedService = services?.slice(0, 6) || [];
    const params = useParams();

          useEffect(() => {
            axios.get('https://dakpion-server.vercel.app/services')
            .then(res => {
              setServices(res.data)
            })
            .catch(error => {
              Swal.fire("Error","can not get the service", error);
            })
          },[params])

    return (
         <div className="my-20">

          <div className="mb-16">
            {/* Tag + Icon */}
            <div className="inline-flex items-center gap-2 px-4 py-1 text-sm font-semibold text-indigo-600 bg-indigo-100 rounded-full shadow-sm mb-4"> Curated Collection
            </div>

            {/* Section Heading with Gradient Bar */}
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
              <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
                Popular <span className="text-indigo-600">Services</span>
              </h2>
            </div>
          </div>



          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {displayedService?.map((service) => (
              <div
                key={service._id}
                className="relative flex flex-col md:flex-row bg-base-200 backdrop-blur-lg  rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] overflow-hidden group transition-all duration-300 hover:shadow-[0_30px_60px_rgba(0,0,0,0.2)] hover:scale-[1.02]"
              >

                {/* Left big image */}
                <div className="md:w-1/2 w-full h-64 md:h-auto relative z-10">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Service Provider */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-3 bg-white/20 backdrop-blur-xs px-2 py-2 rounded-full shadow-md">
                    <img
                      src={service.providerImage || 'https://i.ibb.co/PvTtyb2t/free-user-icon-3296-thumb.png'}
                      alt={service.providerName}
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-400"
                    />
                    <div>
                      <p className="text-sm font-bold">{service.providerName}</p>
                      <p className="text-xs text-gray-500">Service Provider</p>
                    </div>
                  </div>
                </div>


                {/* Right content */}
                <div className="md:w-1/2 w-full p-6 flex flex-col justify-between relative z-10 ">
                  <div className="space-y-2 transition-all group-hover:ml-2 transform ease-in-out duration-500 ">
                    <h3 className="text-2xl font-bold text-primary group-hover:text-indigo-400 transition-colors duration-3000">
                      {service.name}
                    </h3>
                    <p className="text-secondary text-sm">
                      {service.description.length > 100 ? service.description.slice(0, 100) + '...' : service.description}
                    </p>

                    <div className="flex flex-wrap gap-3 mt-2">

                      <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-600 font-semibold text-sm">
                        <FaMoneyBillWave className="text-base" /> {service.price} BDT
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 text-right transition-all group-hover:ml-2 transform ease-in-out duration-500">
                    <Link to={`/services/${service._id}`}>
                      <button className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white px-6 py-2 rounded-full shadow-lg transition-colors duration-500 animate-pulse hover:animate-none">
                        <FaSearch /> View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

      {
        services?.length > 6 && (


          <div className="mt-12 text-center">
            <Link
              to="/allServices"
              className="relative inline-flex items-center gap-3 px-12 py-4 font-bold uppercase tracking-widest text-white
                bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700
                rounded-lg
                shadow-lg shadow-indigo-900/50
                focus:outline-none focus:ring-4 focus:ring-indigo-500
                overflow-hidden
                transition duration-300 ease-in-out
                hover:brightness-110 hover:scale-105"
            >
              {/* Skewed background accent */}
              <span className="absolute left-0 top-0 h-full w-12 bg-white/20 -skew-x-12 rounded-tr-lg rounded-br-lg pointer-events-none"></span>

              View All Services

              <FaRocket className="relative text-xl text-white drop-shadow-md" />
            </Link>
          </div>


        )
      }
    </div>
    );
};

export default PopularServices;